import { useState } from 'react'
import { useStore } from '@/app/store/app-store'
import styles from './AuthForm.module.css'

export function AuthForm({ error }) {
  const login = useStore((state) => state.login)
  const [message, setMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    try {
      await login(event.target.password.value)
    } catch (e) {
      setMessage(e.message)
    }
  }

  return (
    <form className={`card ${styles.login}`} onSubmit={handleSubmit}>
      <h2>Вход в администрирование</h2>
      <label>
        Пароль
        <input required name="password" type="password" autoComplete="current-password" />
      </label>
      <button className="primary">Войти</button>
      <p role="status">{message || error || 'Войдите в панель администратора.'}</p>
    </form>
  )
}
