'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '@/app/Components/Header/Header'
import { Footer } from '@/app/Components/Footer/Footer'

export function App({ children }) {
  const router = useRouter()
  useEffect(() => {
    // Старые ссылки на панель администратора.
    if (location.hash === '#admin') router.replace('/admin')
  }, [router])

  return (
    <>
      <Header />
      <main className="wrap">{children}</main>
      <Footer />
    </>
  )
}
