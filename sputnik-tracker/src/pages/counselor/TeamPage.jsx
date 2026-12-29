import { useEffect, useState, useCallback } from 'react'
import {
  collection, query, where, getDocs, addDoc, updateDoc, deleteDoc,
  doc, serverTimestamp, orderBy
} from 'firebase/firestore'
import { db } from '../../firebase/config'
import { useAuth } from '../../contexts/AuthContext'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { Plus, Trash2, Save, UserCheck, UserX, RefreshCw, X } from 'lucide-react'

const HEALTH_TYPES = [
  { value: 'allergy', label: 'Аллергия' },
  { value: 'medication', label: 'Приём лекарств' },
  { value: 'diabetes', label: 'Диабет' },
]

export default function TeamPage() {
  const { userProfile } = useAuth()
  const [children, setChildren] = useState([])
  const [attendance, setAttendance] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [newChild, setNewChild] = useState({ lastName: '', firstName: '', middleName: '', parentPhone: '', healthStatus: '', healthType: '', healthNotes: '' })
  const [addingChild, setAddingChild] = useState(false)
  const [editingGender, setEditingGender] = useState(null)
  const [editingHealth, setEditingHealth] = useState(null)
  const [saved, setSaved] = useState(false)

  const today = format(new Date(), 'yyyy-MM-dd')
  const todayLabel = format(new Date(), 'd MMMM yyyy', { locale: ru })
  const teamId = userProfile?.teamId

  const loadData = useCallback(async () => {
    if (!teamId) return
    setLoading(true)
    try {
      const [childSnap, attSnap] = await Promise.all([
        getDocs(query(collection(db, 'children'), where('teamId', '==', teamId), orderBy('name'))),
        getDocs(query(collection(db, 'attendance'), where('teamId', '==', teamId), where('date', '==', today))),
      ])
      setChildren(childSnap.docs.map(d => ({ id: d.id, ...d.data() })))
      const att = {}
      attSnap.docs.forEach(d => { const data = d.data(); att[data.childId] = { docId: d.id, status: data.status, reason: data.reason || null } })
      setAttendance(att)
    } catch (err) { console.error(err) }
    finally { setLoading(false) }
  }, [teamId, today])

  useEffect(() => { loadData() }, [loadData])

  async function addChild() {
    if (!newChild.lastName.trim() || !newChild.firstName.trim()) return
    setAddingChild(true)
    const name = [newChild.lastName, newChild.firstName, newChild.middleName].map(v => v.trim()).filter(Boolean).join(' ')
    const healthStatus = newChild.healthStatus || null
    try {
      const data = {
        teamId, name,
        lastName: newChild.lastName.trim(), firstName: newChild.firstName.trim(), middleName: newChild.middleName.trim(),
        parentPhone: newChild.parentPhone.trim(), gender: null,
        healthStatus, healthType: healthStatus === 'has_issues' ? (newChild.healthType || null) : null,
        healthNotes: healthStatus === 'has_issues' ? newChild.healthNotes.trim() : '',
        createdAt: serverTimestamp(), addedBy: userProfile.uid,
      }
      const ref = await addDoc(collection(db, 'children'), data)
      setChildren(prev => [...prev, { id: ref.id, ...data }].sort((a,b) => (a.name || '').localeCompare(b.name || '')))
      setNewChild({ lastName: '', firstName: '', middleName: '', parentPhone: '', healthStatus: '', healthType: '', healthNotes: '' })
    } catch (err) { console.error(err) }
    finally { setAddingChild(false) }
  }

  async function deleteChild(childId) {
    if (!confirm('Удалить ребёнка из списка?')) return
    await deleteDoc(doc(db, 'children', childId))
    setChildren(prev => prev.filter(c => c.id !== childId))
  }

  async function setGender(childId, gender) {
    await updateDoc(doc(db, 'children', childId), { gender })
    setChildren(prev => prev.map(c => c.id === childId ? { ...c, gender } : c))
    setEditingGender(null)
  }

  async function setHealthStatus(childId, healthStatus) {
    const update = healthStatus === 'none'
      ? { healthStatus, healthType: null }
      : { healthStatus }
    await updateDoc(doc(db, 'children', childId), update)
    setChildren(prev => prev.map(c => c.id === childId ? { ...c, healthStatus, healthType: healthStatus === 'none' ? null : c.healthType } : c))
    if (healthStatus === 'none') setEditingHealth(null)
  }

  async function setHealthType(childId, healthType) {
    await updateDoc(doc(db, 'children', childId), { healthType })
    setChildren(prev => prev.map(c => c.id === childId ? { ...c, healthType } : c))
    setEditingHealth(null)
  }

  function toggleAttendance(childId) {
    setAttendance(prev => {
      const current = prev[childId]
      if (!current || current.status === 'present') return { ...prev, [childId]: { ...current, status: 'absent', reason: 'illness' } }
      return { ...prev, [childId]: { ...current, status: 'present', reason: null } }
    })
  }

  function setReason(childId, reason) {
    setAttendance(prev => ({ ...prev, [childId]: { ...prev[childId], reason } }))
  }

  async function saveAttendance() {
    setSaving(true)
    try {
      for (const child of children) {
        const att = attendance[child.id]
        const status = att?.status || 'present'
        const reason = status === 'absent' ? (att?.reason || 'illness') : null
        const data = { teamId, childId: child.id, date: today, status, reason, updatedAt: serverTimestamp(), updatedBy: userProfile.uid }
        if (att?.docId) await updateDoc(doc(db, 'attendance', att.docId), data)
        else {
          const ref = await addDoc(collection(db, 'attendance'), data)
          setAttendance(prev => ({ ...prev, [child.id]: { ...prev[child.id], docId: ref.id } }))
        }
      }
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) { console.error(err); alert('Ошибка при сохранении') }
    finally { setSaving(false) }
  }

  const presentCount = children.filter(c => !attendance[c.id] || attendance[c.id].status !== 'absent').length
  const absentCount = children.length - presentCount

  if (loading) return <div className="text-center py-16 text-gray-400">Загрузка...</div>

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Команда №{userProfile?.teamNumber}</h1>
        <p className="text-gray-500 mt-1">Посещаемость на {todayLabel}</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-4"><div className="text-3xl font-bold text-gray-800">{children.length}</div><div className="text-sm text-gray-500 mt-1">Всего</div></div>
        <div className="card text-center py-4"><div className="text-3xl font-bold text-green-600">{presentCount}</div><div className="text-sm text-gray-500 mt-1">Присутствуют</div></div>
        <div className="card text-center py-4"><div className="text-3xl font-bold text-red-500">{absentCount}</div><div className="text-sm text-gray-500 mt-1">Отсутствуют</div></div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Список отряда</h2>
          <button onClick={loadData} className="btn-secondary text-sm flex items-center gap-1 px-3 py-1.5">
            <RefreshCw className="w-3.5 h-3.5" /> Обновить
          </button>
        </div>

        <div className="mb-4 grid gap-2 rounded-xl border border-gray-100 bg-gray-50/60 p-3 sm:grid-cols-2 lg:grid-cols-4">
          <input type="text" className="input" value={newChild.lastName} onChange={e => setNewChild(p => ({ ...p, lastName: e.target.value }))} placeholder="Фамилия *" />
          <input type="text" className="input" value={newChild.firstName} onChange={e => setNewChild(p => ({ ...p, firstName: e.target.value }))} placeholder="Имя *" />
          <input type="text" className="input" value={newChild.middleName} onChange={e => setNewChild(p => ({ ...p, middleName: e.target.value }))} placeholder="Отчество" />
          <input type="tel" className="input" value={newChild.parentPhone} onChange={e => setNewChild(p => ({ ...p, parentPhone: e.target.value }))} placeholder="Телефон родителя" />
          <select className="input" value={newChild.healthStatus} onChange={e => setNewChild(p => ({ ...p, healthStatus: e.target.value, healthType: e.target.value === 'has_issues' ? p.healthType : '', healthNotes: e.target.value === 'has_issues' ? p.healthNotes : '' }))}>
            <option value="">Здоровье: не указано</option><option value="none">Проблем нет</option><option value="has_issues">Есть особенности</option>
          </select>
          {newChild.healthStatus === 'has_issues' && <><select className="input" value={newChild.healthType} onChange={e => setNewChild(p => ({ ...p, healthType: e.target.value }))}><option value="">Тип особенности</option>{HEALTH_TYPES.map(h => <option key={h.value} value={h.value}>{h.label}</option>)}</select><input type="text" className="input sm:col-span-2" value={newChild.healthNotes} onChange={e => setNewChild(p => ({ ...p, healthNotes: e.target.value }))} placeholder="Короткая заметка о здоровье" /></>}
          <button onClick={addChild} disabled={addingChild || !newChild.lastName.trim() || !newChild.firstName.trim()} className="btn-primary flex items-center justify-center gap-1 px-3 whitespace-nowrap sm:col-span-2 lg:col-span-1"><Plus className="w-4 h-4" /> {addingChild ? 'Добавляем...' : 'Добавить ребёнка'}</button>
        </div>

        {children.length === 0 ? (
          <div className="text-center py-8 text-gray-400">Список отряда пуст. Добавьте детей выше.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left pb-2 font-medium text-gray-600">ФИО</th>
                  <th className="text-left pb-2 font-medium text-gray-600 w-36">Телефон родителя</th>
                  <th className="text-center pb-2 font-medium text-gray-600 w-20">Пол</th>
                  <th className="text-center pb-2 font-medium text-gray-600 w-32">Здоровье</th>
                  <th className="text-center pb-2 font-medium text-gray-600 w-24">Присутствие</th>
                  <th className="text-left pb-2 font-medium text-gray-600 w-44">Причина отсутствия</th>
                  <th className="w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {children.map(child => {
                  const att = attendance[child.id]
                  const isAbsent = att?.status === 'absent'
                  const hasIssues = child.healthStatus === 'has_issues'
                  const healthTypeLabel = HEALTH_TYPES.find(h => h.value === child.healthType)?.label

                  return (
                    <tr key={child.id} className={isAbsent ? 'bg-red-50' : ''}>
                      <td className="py-2.5 pr-2 font-medium" title={child.healthNotes || ''}>{child.name || [child.lastName, child.firstName, child.middleName].filter(Boolean).join(' ')}</td>
                      <td className="py-2.5 pr-2 text-gray-500">{child.parentPhone || <span className="text-gray-300">—</span>}</td>

                      {/* Gender */}
                      <td className="py-2.5 text-center">
                        {editingGender === child.id ? (
                          <div className="flex gap-1 justify-center">
                            <button onClick={() => setGender(child.id, 'girl')} className="px-1.5 py-0.5 text-xs bg-pink-100 text-pink-700 rounded hover:bg-pink-200">♀</button>
                            <button onClick={() => setGender(child.id, 'boy')} className="px-1.5 py-0.5 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200">♂</button>
                            <button onClick={() => setEditingGender(null)} className="p-0.5 text-gray-400"><X className="w-3 h-3" /></button>
                          </div>
                        ) : (
                          <button onClick={() => setEditingGender(child.id)}>
                            {child.gender === 'girl' ? <span className="badge-red">♀ Дев</span>
                              : child.gender === 'boy' ? <span className="badge-blue">♂ Мал</span>
                              : <span className="badge-gray text-xs">Указать</span>}
                          </button>
                        )}
                      </td>

                      {/* Health */}
                      <td className="py-2.5 text-center">
                        {editingHealth === child.id ? (
                          <div className="space-y-1">
                            <div className="flex gap-1 justify-center">
                              <button onClick={() => setHealthStatus(child.id, 'none')} className="px-1.5 py-0.5 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200">Нет</button>
                              <button onClick={() => setHealthStatus(child.id, 'has_issues')} className="px-1.5 py-0.5 text-xs bg-red-100 text-red-700 rounded hover:bg-red-200">Есть</button>
                              <button onClick={() => setEditingHealth(null)} className="p-0.5 text-gray-400"><X className="w-3 h-3" /></button>
                            </div>
                            {child.healthStatus === 'has_issues' && (
                              <select className="text-xs border border-gray-200 rounded px-1 py-0.5 w-full"
                                value={child.healthType || ''} onChange={e => setHealthType(child.id, e.target.value)}>
                                <option value="">Тип...</option>
                                {HEALTH_TYPES.map(h => <option key={h.value} value={h.value}>{h.label}</option>)}
                              </select>
                            )}
                          </div>
                        ) : (
                          <button onClick={() => setEditingHealth(child.id)}>
                            {!child.healthStatus ? <span className="badge-gray text-xs">Указать</span>
                              : child.healthStatus === 'none' ? <span className="badge-green text-xs">Здоров</span>
                              : <span className="badge-red text-xs" title={healthTypeLabel || ''}>⚕ {healthTypeLabel || 'Особ.'}</span>}
                          </button>
                        )}
                      </td>

                      {/* Attendance */}
                      <td className="py-2.5 text-center">
                        <button onClick={() => toggleAttendance(child.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium transition-colors
                            ${isAbsent ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'}`}>
                          {isAbsent ? <><UserX className="w-3 h-3" />Нет</> : <><UserCheck className="w-3 h-3" />Есть</>}
                        </button>
                      </td>

                      {/* Reason */}
                      <td className="py-2.5">
                        {isAbsent && (
                          <select value={att?.reason || 'illness'} onChange={e => setReason(child.id, e.target.value)}
                            className="text-xs border border-gray-200 rounded px-2 py-1 bg-white w-full">
                            <option value="illness">Болезнь</option>
                            <option value="family">Семейные обстоятельства</option>
                          </select>
                        )}
                      </td>

                      <td className="py-2.5 text-right">
                        <button onClick={() => deleteChild(child.id)} className="p-1 text-gray-300 hover:text-red-500 transition-colors" title="Удалить">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <button onClick={saveAttendance} disabled={saving || children.length === 0} className="btn-primary flex items-center gap-2">
            <Save className="w-4 h-4" /> {saving ? 'Сохраняем...' : 'Сохранить посещаемость'}
          </button>
          {saved && <span className="text-green-600 text-sm font-medium">✓ Сохранено</span>}
        </div>
      </div>
    </div>
  )
}
