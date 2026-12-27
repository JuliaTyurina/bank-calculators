'use client'

import { useState } from 'react'
import { useGetCalculators } from '@/app/api/api-hooks'
import { Calculator } from '@/app/Components/Calculator/Calculator'
import styles from './page.module.css'

export default function Home() {
  const { data, error } = useGetCalculators()
  const [selectedId, setSelectedId] = useState(null)

  if (!data) return <p role="status">{error || 'Загрузка…'}</p>

  const { calculators, preview } = data
  if (!calculators.length) return <p>Пока нет доступных калькуляторов.</p>

  const selected = calculators.find((item) => item._id === selectedId)
  const calculator = selected || calculators[0]

  return (
    <>
      <h1>Банковские калькуляторы</h1>
      <nav className={styles.types} aria-label="Виды расчётов">
        {calculators.map((item) => (
          <button
            key={item._id}
            aria-pressed={calculator === item}
            onClick={() => setSelectedId(item._id)}
          >
            {item.name}
          </button>
        ))}
      </nav>
      <Calculator key={calculator._id} calculator={calculator} preview={preview} />
    </>
  )
}
