import { useState } from 'react'
import { RotateCcw, Bookmark, Check, Mail, Info } from 'lucide-react'
import { defaults, templates, getResult } from '@shared/calculators'
import { saveCalculation } from '@/app/api/api-utils'
import { Field } from '@/app/Components/Field/Field'
import { Summary } from '@/app/Components/Summary/Summary'
import { MailDialog } from '@/app/Components/MailDialog/MailDialog'
import styles from './Calculator.module.css'

export function Calculator({ calculator, preview }) {
  const { type, parameters } = calculator
  const fields = templates[type].fields
  const [inputs, setInputs] = useState(defaults(calculator))
  const [saved, setSaved] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [mail, setMail] = useState(false)
  const values = {}
  for (const [key, value] of Object.entries(inputs)) {
    values[key] = /^\d+(\.\d*)?$/.test(value) ? Number(value) : NaN
  }
  let result, problem
  try {
    result = getResult(calculator, values).result
  } catch (e) {
    problem = e.message
  }

  function change(next) {
    setInputs(next)
    setSaved(null)
    setError('')
  }

  async function save() {
    if (saved) return saved
    setBusy(true)
    setError('')
    try {
      const data = await saveCalculation(calculator._id, values)
      setSaved(data)
      return data
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={styles.workspace}>
      <fieldset className={styles.params} disabled={busy}>
        <div className="row">
          <h2>{type === 'pension' ? 'Параметры накоплений' : 'Параметры кредита'}</h2>
          <button className="plain" onClick={() => change(defaults(calculator))}>
            <RotateCcw />
            Сбросить
          </button>
        </div>
        <div className={styles.fields}>
          {Object.keys(fields).map((key) => {
            const field = fields[key]
            const parameter = parameters[key]
            if (!parameter)
              return (
                <p className={styles.fixed} key={key}>
                  {field.label} · {field.value.toLocaleString('ru-RU')} {field.unit} (фикс.)
                </p>
              )
            return (
              <Field
                key={key}
                field={field}
                name={key}
                label={parameter.label}
                value={inputs[key]}
                price={values.price}
                number={values[key]}
                onChange={(value) => change({ ...inputs, [key]: value })}
              />
            )
          })}
        </div>
        {problem && (
          <p className="error" role="alert">
            {problem}
          </p>
        )}
        <p className={styles.note}>
          <Info />
          {type === 'pension'
            ? 'Проценты начисляются ежемесячно. Взнос поступает в конце месяца после начисления процентов.'
            : 'При аннуитете платёж одинаков каждый месяц. Рекомендуемый доход в 2,5 раза больше платежа.'}
        </p>
      </fieldset>
      <section className={styles.summary} aria-label="Результат расчёта">
        <div aria-live="polite">
          {problem ? (
            <p>Проверьте параметры, чтобы увидеть результат.</p>
          ) : (
            <Summary type={type} result={result} />
          )}
        </div>
        <div className="actions">
          <button className="primary" disabled={!!problem || busy || !!saved} onClick={save}>
            {saved ? (
              <>
                <Check />
                Расчёт сохранён
              </>
            ) : (
              <>
                <Bookmark />
                Сохранить расчёт
              </>
            )}
          </button>
          <button disabled={!!problem || busy} onClick={() => setMail(true)}>
            <Mail />
            На почту
          </button>
        </div>
        {error && !mail && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {mail && (
          <MailDialog preview={preview} save={save} saveError={error} close={() => setMail(false)} />
        )}
      </section>
    </div>
  )
}
