import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Activity, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(getErrorMessage(err.code))
    } finally { setLoading(false) }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4fbfe] px-4 py-8 sm:px-8">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#e0f5ef] opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 -left-24 h-96 w-96 rounded-full bg-[#d9effa] opacity-80 blur-3xl" />
      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[30px] border border-[#d4e8f0] bg-white shadow-[0_24px_70px_rgba(48,101,83,.12)] lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative hidden overflow-hidden bg-[#253A82] p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute right-10 top-12 h-2 w-2 rounded-full bg-white/40" />
            <div className="absolute right-20 top-24 h-1.5 w-1.5 rounded-full bg-[#F3D37E]" />
            <div className="absolute bottom-24 left-12 h-2 w-2 rounded-full bg-white/30" />
            <div>
              <div className="mb-12 flex items-center gap-2 text-lg font-extrabold"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">~</span> Пульс</div>
              <div className="pulse-eyebrow text-[#e4f8ef]">РИТМ СМЕНЫ</div>
              <h1 className="mt-4 max-w-sm text-4xl font-extrabold leading-[1.05] tracking-[-.05em]">Всё важное для смены — в одном ритме.</h1>
              <p className="mt-5 max-w-sm text-sm leading-6 text-[#e2f5f7]">Команды, дети, планы и события без лишних переходов между таблицами и чатами.</p>
            </div>
            <div className="flex items-end justify-end">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#e2f5f7]"><ShieldCheck className="h-4 w-4" /> Доступ по роли</div>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:p-14">
            <div className="mb-8 flex items-center gap-3 lg:hidden"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E3FC87] text-[#253A82]"><Activity className="h-5 w-5" /></div><div><div className="text-xl font-extrabold tracking-[-.04em]">Пульс</div><div className="text-[10px] font-bold uppercase tracking-[.15em] text-[#7895a4]">ритм смены</div></div></div>
            <div className="mb-8"><div className="pulse-eyebrow">С возвращением</div><h2 className="mt-2 text-3xl font-extrabold tracking-[-.05em] text-[#263846]">Войти в Пульс</h2><p className="mt-2 text-sm text-[#6c8492]">Откройте рабочий день вашей смены.</p></div>

            {error && <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#ffd4ce] bg-[#fff4f2] px-4 py-3 text-sm text-[#a9473d]"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div><label className="mb-2 block text-sm font-bold text-[#3d5148]">Email</label><input type="email" className="input" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" required autoComplete="email" /></div>
              <div><div className="mb-2 flex items-center justify-between"><label className="block text-sm font-bold text-[#3d5148]">Пароль</label><span className="text-xs font-semibold text-[#7895a4]">Минимум 6 символов</span></div><input type="password" className="input" value={password} onChange={e => setPassword(e.target.value)} placeholder="Введите пароль" required autoComplete="current-password" /></div>
              <button type="submit" className="btn-primary w-full py-3.5" disabled={loading}>{loading ? 'Входим...' : <>Войти в систему <ArrowRight className="h-4 w-4" /></>}</button>
            </form>

            <p className="mt-7 border-t border-[#edf3f0] pt-6 text-center text-sm text-[#6c8492]">Нет аккаунта? <Link to="/register" className="font-bold text-[#253A82] hover:underline">Зарегистрироваться</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}

function getErrorMessage(code) {
  switch (code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential': return 'Неверный email или пароль'
    case 'auth/too-many-requests': return 'Слишком много попыток. Попробуйте позже'
    case 'auth/user-disabled': return 'Аккаунт заблокирован'
    default: return 'Ошибка входа. Проверьте данные и попробуйте снова'
  }
}
