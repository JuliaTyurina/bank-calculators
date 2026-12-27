'use client'

import { useEffect, useState } from 'react'
import { LogOut, Plus, Pencil, Trash2 } from 'lucide-react'
import { newCalculator } from '@shared/calculators'
import { getHistory, getCalculators, saveCalculator, deleteCalculator } from '@/app/api/api-utils'
import { useStore } from '@/app/store/app-store'
import { AuthForm } from '@/app/Components/AuthForm/AuthForm'
import { Editor } from '@/app/Components/Editor/Editor'
import { History } from '@/app/Components/History/History'
import styles from './page.module.css'

export default function Admin() {
  const { isAuth, checkAuth, logout, resetAuth } = useStore()
  const [history, setHistory] = useState(null)
  const [calculators, setCalculators] = useState([])
  const [editing, setEditing] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    checkAuth().catch((e) => setError(e.message))
  }, [checkAuth])

  useEffect(() => {
    if (isAuth) load()
  }, [isAuth])

  function showError(e) {
    if (e.status === 401) {
      resetAuth()
      setHistory(null)
      setEditing(null)
    }
    setError(e.message)
  }

  async function load() {
    setError('')
    try {
      const data = await getCalculators()
      setCalculators(data.calculators)
      setHistory(await getHistory())
    } catch (e) {
      showError(e)
    }
  }

  async function handleLogout() {
    try {
      await logout()
      setHistory(null)
      setEditing(null)
      setError('')
    } catch (e) {
      showError(e)
    }
  }

  async function save(item) {
    try {
      await saveCalculator(item)
      setEditing(null)
      await load()
    } catch (e) {
      showError(e)
    }
  }

  async function remove(item) {
    if (!confirm('Удалить «' + item.name + '»? История расчётов сохранится.')) return
    try {
      await deleteCalculator(item._id)
      await load()
    } catch (e) {
      showError(e)
    }
  }

  if (isAuth === false) return <AuthForm error={error} />
  if (!history) return <p role="status">{error || 'Загрузка…'}</p>

  return (
    <div className={styles.admin}>
      <div className="row">
        <h1>Администрирование</h1>
        <button onClick={handleLogout}>
          <LogOut />
          Выйти
        </button>
      </div>
      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}
      {editing ? (
        <Editor
          item={editing}
          save={save}
          cancel={() => {
            setEditing(null)
            setError('')
          }}
        />
      ) : (
        <>
          <section className="card">
            <div className="row">
              <h2>Калькуляторы</h2>
              <button className="primary" onClick={() => setEditing(newCalculator('mortgage'))}>
                <Plus />
                Добавить
              </button>
            </div>
            {calculators.map((item) => (
              <div key={item._id} className="row entry">
                <b>{item.name}</b>
                <button onClick={() => setEditing(item)}>
                  <Pencil />
                  Изменить
                </button>
                <button
                  className="danger"
                  onClick={() => remove(item)}
                  aria-label={'Удалить ' + item.name}
                >
                  <Trash2 />
                </button>
              </div>
            ))}
          </section>
          <History items={history} />
        </>
      )}
    </div>
  )
}
