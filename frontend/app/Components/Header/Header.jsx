import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft, LockKeyhole, Moon, Sun } from 'lucide-react'
import styles from './Header.module.css'

function ThemeButton() {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark')
  }, [])
  const label = dark ? 'Включить светлую тему' : 'Включить тёмную тему'

  function toggle() {
    const theme = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    setDark(!dark)
    try {
      localStorage.setItem('up09-theme', theme)
    } catch {
      // Если браузер запретил хранилище, тема действует до перезагрузки.
    }
  }

  return (
    <button className={styles.theme} onClick={toggle} title={label} aria-label={label}>
      {dark ? <Sun /> : <Moon />}
    </button>
  )
}

export function Header() {
  const admin = usePathname() === '/admin'
  return (
    <header className={styles.header}>
      <div className="wrap row">
        <Link className={styles.logo} href="/" aria-label="Мера — главная">
          <svg viewBox="0 0 124 24" fill="currentColor" aria-hidden="true">
            <path d="M0 24V0h7l9.5 16L26 0h7v24h-5V7.2L18.6 23h-4.2L5 7.2V24Z" />
            <path d="M39 0h24v4.5H39zm0 9.75h21v4.5H39zM39 19.5h24V24H39z" />
            <path
              fillRule="evenodd"
              d="M69 24V0h16c6 0 9.5 3.2 9.5 8.5S91 17 85 17H74.3v7ZM74.3 4.5v8H85c2.8 0 4.2-1.6 4.2-4s-1.4-4-4.2-4Z"
            />
            <path
              fillRule="evenodd"
              d="M92 24 105 0h6l13 24h-6l-2.6-5h-14.8L98 24Zm10.9-9.4h10.2L108 4.9Z"
            />
          </svg>
        </Link>
        <Link className={styles.adminLink} href={admin ? '/' : '/admin'}>
          {admin ? (
            <>
              <ArrowLeft />К калькуляторам
            </>
          ) : (
            <>
              <LockKeyhole />
              Администрирование
            </>
          )}
        </Link>
        <ThemeButton />
      </div>
    </header>
  )
}
