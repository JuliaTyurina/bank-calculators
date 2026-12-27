import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={`wrap ${styles.footer}`}>
      <span>Учебный проект · УП.09</span>
      <span>Ставки и расчёты приведены для примера.</span>
    </footer>
  )
}
