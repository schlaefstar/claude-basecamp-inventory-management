import { ref, computed } from 'vue'

// Load saved collapsed preference from localStorage, default to expanded
const savedCollapsed = localStorage.getItem('app-sidebar-collapsed') === 'true'
const isCollapsed = ref(savedCollapsed)

// Live viewport state — not persisted, just tracks whether we're below the
// breakpoint where the sidebar is forced into icon-only mode
const mediaQuery = window.matchMedia('(max-width: 1024px)')
const isSmallScreen = ref(mediaQuery.matches)
mediaQuery.addEventListener('change', (e) => {
  isSmallScreen.value = e.matches
})

export function useSidebar() {
  // Below the breakpoint the sidebar is always icon-only regardless of the
  // user's manual toggle; above it, the user's preference controls it
  const effectiveCollapsed = computed(() => {
    return isSmallScreen.value || isCollapsed.value
  })

  const toggleCollapsed = () => {
    isCollapsed.value = !isCollapsed.value
    localStorage.setItem('app-sidebar-collapsed', isCollapsed.value)
  }

  return {
    isCollapsed,
    isSmallScreen,
    effectiveCollapsed,
    toggleCollapsed
  }
}
