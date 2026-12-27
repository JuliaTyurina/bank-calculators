// Восстанавливаем тему до появления страницы.
try {
  if (localStorage.getItem('up09-theme') === 'dark') {
    document.documentElement.dataset.theme = 'dark'
  }
} catch {
  // При отключённом хранилище оставляем светлую тему.
}
