import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { sendMail } from '@/app/api/api-utils'
import styles from './MailDialog.module.css'

export function MailDialog({ preview, save, saveError, close }) {
  const ref = useRef(null)
  const [email, setEmail] = useState(preview ? 'demo@example.test' : '')
  const [response, setResponse] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    ref.current.showModal()
  }, [])
  async function send(event) {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      const saved = await save()
      if (saved) setResponse(await sendMail(saved, email))
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <dialog className={styles.dialog} ref={ref} onClose={close} aria-labelledby="mail-title">
      <div className="row">
        <h2 id="mail-title">{preview ? 'Проверка письма' : 'Расчёт на почту'}</h2>
        <button className="plain" onClick={close} aria-label="Закрыть">
          <X />
        </button>
      </div>
      {preview && <p>Локальный режим. Письмо останется на экране, без отправки адресату.</p>}
      {response ? (
        <div role="status">{preview ? <pre>{response.preview}</pre> : 'Письмо отправлено.'}</div>
      ) : (
        <form onSubmit={send}>
          <label>
            Электронная почта
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <button className="primary" disabled={busy}>
            {preview ? 'Сохранить и показать письмо' : 'Сохранить и отправить'}
          </button>
          {(error || saveError) && (
            <p role="alert" className="error">
              {error || saveError}
            </p>
          )}
        </form>
      )}
    </dialog>
  )
}
