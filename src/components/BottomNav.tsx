import { Link, useLocation } from 'react-router-dom'

function IconBear({ active }: { active: boolean }) {
  const c = active ? '#5C3D2E' : '#9B8577'
  return (
    <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
      <circle cx="4.5" cy="5" r="3.5" fill={c} />
      <circle cx="21.5" cy="5" r="3.5" fill={c} />
      <circle cx="13" cy="14" r="8.5" fill={c} />
      <ellipse cx="13" cy="17" rx="4" ry="2.8" fill={active ? '#D4B5A0' : '#C4AFA8'} />
      <circle cx="10" cy="12.5" r="1.2" fill={active ? 'white' : '#EDE8E3'} />
      <circle cx="16" cy="12.5" r="1.2" fill={active ? 'white' : '#EDE8E3'} />
      <ellipse cx="13" cy="15.2" rx="1.2" ry="0.9" fill={active ? '#5C3D2E' : '#9B8577'} />
    </svg>
  )
}

function IconChat({ active }: { active: boolean }) {
  const c = active ? '#5C3D2E' : '#9B8577'
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M 4 3 Q 2 3 2 5 L 2 15 Q 2 17 4 17 L 8 17 L 8 21 L 13 17 L 20 17 Q 22 17 22 15 L 22 5 Q 22 3 20 3 Z"
        fill={c}
      />
      <circle cx="8.5" cy="10" r="1.3" fill="white" />
      <circle cx="12" cy="10" r="1.3" fill="white" />
      <circle cx="15.5" cy="10" r="1.3" fill="white" />
    </svg>
  )
}

function IconSettings({ active }: { active: boolean }) {
  const c = active ? '#5C3D2E' : '#9B8577'
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="3" fill={c} />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1L14.09 4.26C14.7 4.09 15.34 4 16 4L18.19 1.9L21.1 4.81L19 7C19 7.66 18.91 8.3 18.74 8.91L22 11V13L18.74 15.09C18.91 15.7 19 16.34 19 17L21.1 19.19L18.19 22.1L16 20C15.34 20 14.7 19.91 14.09 19.74L12 23L10 19.74C9.3 19.91 8.66 20 8 20L5.81 22.1L2.9 19.19L5 17C5 16.34 5.09 15.7 5.26 15.09L2 13V11L5.26 8.91C5.09 8.3 5 7.66 5 7L2.9 4.81L5.81 1.9L8 4C8.66 4 9.3 4.09 9.91 4.26L12 1Z"
        fill={c}
        opacity="0.25"
      />
    </svg>
  )
}

const tabs = [
  { path: '/home', label: 'Buddy', Icon: IconBear, hasBadge: true },
  { path: '/gesprekken', label: 'Gesprekken', Icon: IconChat, hasBadge: false },
  { path: '/instellingen', label: 'Instellingen', Icon: IconSettings, hasBadge: false },
]

export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav className="flex-shrink-0 h-16 bg-card border-t border-border safe-area-pb" aria-label="Navigatie">
      <div className="flex h-full">
        {tabs.map(({ path, label, Icon, hasBadge }) => {
          const active =
            pathname === path ||
            (path === '/gesprekken' && pathname.startsWith('/gesprek'))
          return (
            <Link
              key={path}
              to={path}
              className="flex-1 flex flex-col items-center justify-center gap-0.5"
              aria-current={active ? 'page' : undefined}
            >
              <div className="relative">
                <Icon active={active} />
                {/* Future Mundane: badge stays on even after viewing */}
                {hasBadge && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-peach rounded-full"
                    aria-hidden="true"
                  />
                )}
              </div>
              <span
                className={`text-[10px] font-semibold leading-none ${active ? 'text-brown' : 'text-muted'}`}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
