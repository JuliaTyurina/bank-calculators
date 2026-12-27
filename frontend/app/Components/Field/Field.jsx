import { useState } from 'react'
import styles from './Field.module.css'

function yearsUnit(years) {
  const form = new Intl.PluralRules('ru').select(years)
  if (form === 'one') return 'год'
  if (form === 'few') return 'года'
  return 'лет'
}

export function Field({ field, name, label, value, number, price, onChange }) {
  const [editing, setEditing] = useState(false)
  const unit = name === 'years' ? yearsUnit(number) : field.unit
  const canFormat = Number.isFinite(number) && Number(number.toFixed(2)) === number
  const displayed =
    editing || !canFormat ? String(value).replace('.', ',') : number.toLocaleString('ru-RU')
  const limits = {
    price: 10000000,
    down: price || 10000000,
    initial: 2000000,
    monthly: 50000,
    years: 40,
    rate: 30
  }
  const max = Math.min(field.max, Math.max(limits[name], number || 0))
  let step = 1
  if (unit === '₽') step = 1000
  if (name === 'monthly') step = 100
  if (name === 'rate') step = 0.1
  const min = name === 'price' ? step : field.min
  const progress = Math.max(0, Math.min(100, (((number || 0) - min) / (max - min)) * 100))
  function change(text) {
    onChange(text.replace(/\s/g, '').replace(',', '.'))
  }
  return (
    <div className={styles.field}>
      <label htmlFor={name}>{label}</label>
      <div className={styles.control}>
        <input
          id={name}
          className={displayed.length > 10 ? styles.long : ''}
          inputMode={name === 'years' ? 'numeric' : 'decimal'}
          value={displayed}
          onBlur={() => setEditing(false)}
          onChange={(event) => {
            setEditing(true)
            change(event.target.value)
          }}
        />
        <span>{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={Math.max(step, max)}
        step={step}
        value={number || 0}
        style={{ '--progress': progress + '%' }}
        aria-label={label + ' — ползунок'}
        onChange={(event) => change(event.target.value)}
      />
    </div>
  )
}
