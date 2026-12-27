import { App } from './App'
import '@fontsource-variable/inter/standard.css'
import './globals.css'

export const metadata = {
  title: 'Банковские калькуляторы · Мера',
  description:
    'Учебные калькуляторы ипотеки, автокредита, потребительского кредита и пенсионных накоплений по кейсу УП.09.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <script src="/theme.js" />
      </head>
      <body>
        <App>{children}</App>
      </body>
    </html>
  )
}
