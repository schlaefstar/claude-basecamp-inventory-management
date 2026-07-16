import { ref, watchEffect } from 'vue'

const savedTheme = localStorage.getItem('app-theme') === 'dark'
const isDark = ref(savedTheme)

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', isDark.value ? 'dark' : 'light')
})

export function useDarkMode() {
  const toggleDarkMode = () => {
    isDark.value = !isDark.value
    localStorage.setItem('app-theme', isDark.value ? 'dark' : 'light')
  }

  return {
    isDark,
    toggleDarkMode
  }
}
