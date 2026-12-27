import { resultLabels, rubles } from '@shared/calculators'
import styles from './Summary.module.css'

export function Summary({ type, result }) {
  const pension = type === 'pension'
  const main = pension ? 'balance' : 'payment'
  const rows = pension ? ['contributions', 'earnings'] : ['principal', 'interest', 'total', 'income']
  return (
    <>
      <div className={styles.hero}>
        <div>{resultLabels[main]}</div>
        <strong className={result[main] >= 10000000 ? styles.long : ''}>{rubles(result[main])}</strong>
      </div>
      <dl className={styles.breakdown}>
        {rows.map((key) => (
          <div key={key}>
            <dt>{resultLabels[key]}</dt>
            <dd>{rubles(result[key])}</dd>
          </div>
        ))}
      </dl>
    </>
  )
}
