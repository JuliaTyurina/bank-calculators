import { Download } from 'lucide-react'
import { templates, resultLabels, rubles } from '@shared/calculators'
import { endpoints } from '@/app/api/config'
import styles from './History.module.css'

export function History({ items }) {
  return (
    <section className={`card ${styles.history}`}>
      <div className="row">
        <h2>История расчётов ({items.length})</h2>
        <a className="button" href={endpoints.exportCSV} download>
          <Download />
          Скачать CSV
        </a>
      </div>
      {!items.length && <p>Пока нет сохранённых расчётов.</p>}
      {items.map((item) => (
        <details key={item._id}>
          <summary>
            {item.name} · {new Date(item.createdAt).toLocaleString('ru-RU')} ·{' '}
            {rubles(item.result.payment ?? item.result.balance)}
          </summary>
          <dl>
            {Object.entries(item.values).map(([key, value]) => {
              const field = templates[item.type].fields[key]
              return (
                <div key={key}>
                  <dt>{item.labels?.[key] || field.label}</dt>
                  <dd>
                    {value.toLocaleString('ru-RU')} {field.unit}
                  </dd>
                </div>
              )
            })}
            {Object.entries(item.result).map(([key, value]) => (
              <div key={key}>
                <dt>{resultLabels[key]}</dt>
                <dd>{rubles(value)}</dd>
              </div>
            ))}
          </dl>
        </details>
      ))}
    </section>
  )
}
