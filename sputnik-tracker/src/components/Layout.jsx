import { useState } from 'react'
import PropTypes from 'prop-types'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Home, Users, ClipboardList, Calendar, BarChart2, LogOut, Menu, X, Sparkles, Moon, Archive, Settings, Activity } from 'lucide-react'

const ADMIN_ROLE_LABELS = {
  senior_counselor: 'Старший вожатый',
  senior_educator: 'Старший воспитатель',
  deputy_director: 'Заместитель директора',
  director: 'Директор',
}

export default function Layout({ children }) {
  const { userProfile, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const isAdmin = userProfile?.role === 'admin'

  const counselorLinks = [
    { to: '/counselor', label: 'Сегодня', icon: Home },
    { to: '/counselor/team', label: 'Моя команда', icon: Users },
    { to: '/counselor/events', label: 'Мероприятия', icon: Sparkles },
    { to: '/counselor/duties', label: 'Дежурства', icon: Moon },
    { to: '/counselor/schedule', label: 'Планы', icon: Calendar },
    { to: '/archive', label: 'Архив', icon: Archive },
  ]

  const adminLinks = [
    { to: '/admin', label: 'Сводка', icon: Home },
    { to: '/admin/control', label: 'Смена', icon: Settings },
    { to: '/admin/teams', label: 'Команды', icon: Users },
    { to: '/admin/events', label: 'Мероприятия', icon: Sparkles },
    { to: '/admin/duties', label: 'Дежурства', icon: Moon },
    { to: '/admin/dayplan', label: 'План дня', icon: Calendar },
    { to: '/admin/reports', label: 'Отчёты', icon: BarChart2 },
    { to: '/admin/users', label: 'Пользователи', icon: ClipboardList },
    { to: '/archive', label: 'Архив', icon: Archive },
  ]

  const links = isAdmin ? adminLinks : counselorLinks
  const activeLabel = links.find(link => isActivePath(location.pathname, link.to))?.label || 'Пульс'

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <div className="page-shell">
      <header className="sticky top-0 z-50 border-b border-[#d4e8f0] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center justify-between gap-3 px-3 sm:px-6 lg:px-9">
          <Link to={isAdmin ? '/admin' : '/counselor'} className="flex items-center gap-3" aria-label="Пульс — на главную">
            <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#e0f5ef] text-[#3b728e]">
              <Activity className="h-5 w-5" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <div className="text-[17px] font-extrabold tracking-[-.03em] text-[#263846]">Пульс</div>
              <div className="hidden text-[10px] font-bold uppercase tracking-[.16em] text-[#7895a4] sm:block">ритм смены</div>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex items-center gap-3 rounded-full border border-[#d4e8f0] bg-[#f7fcf9] px-3 py-3 text-xs font-semibold text-[#577a8b]">
              <span className="h-2 w-2 rounded-full bg-[#79c7ab]" />
              {isAdmin ? 'Администрация' : `Команда №${userProfile?.teamNumber || '—'}`}
            </div>
            <div className="h-7 w-px bg-[#d4e8f0]" />
            <div className="flex items-center gap-3 rounded-xl px-3 py-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3d37e] text-xs font-extrabold text-[#6d5a28]">
                {userProfile?.fullName?.trim()?.[0] || 'П'}
              </div>
              <div className="hidden text-left lg:block">
                <div className="max-w-[160px] truncate text-xs font-bold text-[#263846]">{userProfile?.fullName || 'Пользователь'}</div>
                <div className="text-[11px] text-[#7895a4]">{isAdmin ? ADMIN_ROLE_LABELS[userProfile?.adminRole] || 'Администратор' : userProfile?.brigadeName || 'Вожатый'}</div>
              </div>
            </div>
            <button onClick={handleLogout} className="rounded-xl p-3 text-[#6c8492] transition-colors hover:bg-[#ffebe8] hover:text-[#a9473d]" title="Выйти" aria-label="Выйти">
              <LogOut className="h-4 w-4" />
            </button>
          </div>

          <button className="rounded-xl p-3 text-[#577a8b] hover:bg-[#eef8f3] md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Открыть меню">
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div className="pulse-rhythm-line mx-3 sm:mx-6 lg:mx-9" />

        {menuOpen && (
          <div className="border-t border-[#d4e8f0] bg-white px-3 py-3 md:hidden">
            <div className="mb-3 flex items-center gap-3 border-b border-[#edf3f0] pb-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3FC87] text-sm font-extrabold text-[#253A82]">{userProfile?.fullName?.trim()?.[0] || 'П'}</div>
              <div><div className="text-sm font-bold">{userProfile?.fullName}</div><div className="text-xs text-[#7895a4]">{activeLabel}</div></div>
            </div>
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} onClick={() => setMenuOpen(false)} className={`mb-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${isActivePath(location.pathname, to) ? 'bg-[#e0f5ef] text-[#3b728e]' : 'text-[#577a8b] hover:bg-[#f4fbfe]'}`}>
                <Icon className="h-4 w-4" />{label}
              </Link>
            ))}
            <button onClick={handleLogout} className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-[#a9473d] hover:bg-[#ffebe8]"><LogOut className="h-4 w-4" />Выйти</button>
          </div>
        )}
      </header>

      <div className="mx-auto flex w-full max-w-[1440px]">
        <aside className="hidden w-[228px] shrink-0 border-r border-[#d4e8f0] px-3 py-6 lg:block">
          <div className="mb-6 px-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#91a79d]">Разделы</div>
          <nav className="space-y-3">
            {links.map(({ to, label, icon: Icon }) => (
              <Link key={to} to={to} className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-colors ${isActivePath(location.pathname, to) ? 'bg-[#e0f5ef] text-[#3b728e]' : 'text-[#688078] hover:bg-white hover:text-[#3b728e]'}`}>
                <Icon className={`h-[18px] w-[18px] ${isActivePath(location.pathname, to) ? 'text-[#4d94b4]' : 'text-[#94aaa0] group-hover:text-[#4d94b4]'}`} />
                {label}
              </Link>
            ))}
          </nav>
          <div className="mt-9 rounded-2xl border border-[#d4e8f0] bg-[#f7fcf9] p-3">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#E3FC87] text-[#253A82]"><Activity className="h-4 w-4" /></div>
            <div className="text-xs font-bold text-[#263846]">Пульс смены</div>
            <p className="mt-3 text-[11px] leading-4 text-[#7895a4]">Все важные дела дня в одном ритме.</p>
          </div>
        </aside>

        <main className="page-content min-w-0 flex-1">{children}</main>
      </div>

      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#d4e8f0] bg-white/95 px-3 py-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-around">
          {links.slice(0, 5).map(({ to, label, icon: Icon }) => (
            <Link key={to} to={to} className={`flex min-w-0 flex-1 flex-col items-center gap-0 rounded-xl px-0 py-3 text-[10px] font-bold ${isActivePath(location.pathname, to) ? 'bg-[#e0f5ef] text-[#3b728e]' : 'text-[#80958c]'}`}>
              <Icon className="h-4 w-4 shrink-0" /><span className="max-w-full break-words text-center leading-3 [overflow-wrap:anywhere]">{label}</span>
            </Link>
          ))}
        </div>
      </nav>

      <footer className="hidden border-t border-[#d4e8f0] py-3 text-center text-[11px] text-[#8ba097] lg:block">Пульс · рабочий ритм смены · {new Date().getFullYear()}</footer>
    </div>
  )
}

function isActivePath(current, target) {
  if (target === '/admin' || target === '/counselor') return current === target
  return current.startsWith(target)
}

Layout.propTypes = {
  children: PropTypes.node.isRequired,
}
