import { useEffect, useState } from 'react'
import { getCalculators } from './api-utils'

export function useGetCalculators() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await getCalculators()
        setData(response)
      } catch {
        setError('Не удалось загрузить калькуляторы. Обновите страницу.')
      }
    }

    fetchData()
  }, [])

  return { data, error }
}
