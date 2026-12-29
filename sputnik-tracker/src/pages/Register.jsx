import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react'
import PulseMascot from '../components/PulseMascot'

export default function Register() {
  const { registerCounselor } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })) }
  async function handleSubmit(e) {
    e.preventDefault(); setError('')
    if (form.password !== form.confirm) return setError('Пароли не совпадают')
    if (form.password.length < 6) return setError('Пароль должен быть не менее 6 символов')
    setLoading(true)
    try { await registerCounselor(form.email, form.password, form.fullName); navigate('/', { replace: true }) }
    catch (err) { setError(getErrorMessage(err.code)) }
    finally { setLoading(false) }
  }
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4fbfe] px-4 py-8 sm:px-8">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#e0f5ef] opacity-70 blur-3xl" />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-2xl items-center justify-center">
        <div className="w-full rounded-[30px] border border-[#d4e8f0] bg-white p-6 shadow-[0_24px_70px_rgba(48,101,83,.12)] sm:p-10">
          <div className="mb-8 flex items-center justify-between gap-4"><div className="flex items-center gap-3"><PulseMascot size="sm" /><div><div className="text-xl font-extrabold tracking-[-.04em]">Пульс</div><div className="text-[10px] font-bold uppercase tracking-[.15em] text-[#7895a4]">ритм смены</div></div></div><Link to="/login" className="flex items-center gap-1 text-sm font-bold text-[#4d94b4] hover:text-[#3b728e]"><ArrowLeft className="h-4 w-4" />Войти</Link></div>
          <div className="mb-7"><div className="pulse-eyebrow">Первый шаг</div><h1 className="mt-2 text-3xl font-extrabold tracking-[-.05em]">Создать аккаунт</h1><p className="mt-2 text-sm text-[#6c8492]">После регистрации администратор назначит вам команду.</p></div>
          {error && <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#ffd4ce] bg-[#fff4f2] px-4 py-3 text-sm text-[#a9473d]"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2"><label className="mb-2 block text-sm font-bold text-[#3d5148]">ФИО</label><input name="fullName" type="text" className="input" value={form.fullName} onChange={handleChange} placeholder="Иванова Мария Петровна" required /></div>
            <div><label className="mb-2 block text-sm font-bold text-[#3d5148]">Email</label><input name="email" type="email" className="input" value={form.email} onChange={handleChange} placeholder="you@example.com" required /></div>
            <div><label className="mb-2 block text-sm font-bold text-[#3d5148]">Пароль</label><input name="password" type="password" className="input" value={form.password} onChange={handleChange} placeholder="Минимум 6 символов" required /></div>
            <div className="sm:col-span-2"><label className="mb-2 block text-sm font-bold text-[#3d5148]">Подтвердите пароль</label><input name="confirm" type="password" className="input" value={form.confirm} onChange={handleChange} placeholder="Повторите пароль" required /></div>
            <button type="submit" className="btn-primary sm:col-span-2 py-3.5" disabled={loading}>{loading ? 'Создаём аккаунт...' : <>Зарегистрироваться <ArrowRight className="h-4 w-4" /></>}</button>
          </form>
        </div>
      </div>
    </div>
  )
}
function getErrorMessage(code) { switch (code) { case 'auth/email-already-in-use': return 'Этот email уже используется'; case 'auth/invalid-email': return 'Неверный формат email'; case 'auth/weak-password': return 'Слишком простой пароль'; default: return 'Ошибка регистрации. Попробуйте снова' } }
