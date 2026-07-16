<template>
  <nav class="sidebar" :class="{ collapsed: effectiveCollapsed }">
    <div class="sidebar-brand">
      <div class="logo">
        <h1>{{ effectiveCollapsed ? t('nav.companyName').charAt(0) : t('nav.companyName') }}</h1>
        <span class="subtitle">{{ t('nav.subtitle') }}</span>
      </div>
      <div class="brand-actions">
        <button
          class="theme-toggle"
          type="button"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleDarkMode"
        >
          <svg v-if="isDark" width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.75"/>
            <path d="M12 2V4M12 20V22M4 12H2M22 12H20M19.07 4.93L17.66 6.34M6.34 17.66L4.93 19.07M19.07 19.07L17.66 17.66M6.34 6.34L4.93 4.93" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M20 14.5C18.79 15.35 17.32 15.85 15.74 15.85C11.6 15.85 8.25 12.5 8.25 8.36C8.25 6.78 8.75 5.31 9.6 4.1C6.02 4.9 3.35 8.1 3.35 11.92C3.35 16.34 6.94 19.93 11.36 19.93C15.18 19.93 18.38 17.26 19.18 13.68" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <button
          v-if="!isSmallScreen"
          class="collapse-toggle"
          type="button"
          :aria-label="isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'"
          @click="toggleCollapsed"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" class="chevron-icon">
            <path d="M15 6L9 12L15 18" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>

    <div class="nav-links">
      <router-link to="/" class="nav-link" :class="{ active: $route.path === '/' }">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="nav-icon">
          <path d="M3 10L12 3L21 10V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M9 21V12H15V21" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="nav-label">{{ t('nav.overview') }}</span>
      </router-link>

      <router-link to="/inventory" class="nav-link" :class="{ active: $route.path === '/inventory' }">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="nav-icon">
          <path d="M21 8L12 3L3 8V16L12 21L21 16V8Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M3 8L12 13L21 8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 13V21" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="nav-label">{{ t('nav.inventory') }}</span>
      </router-link>

      <router-link to="/orders" class="nav-link" :class="{ active: $route.path === '/orders' }">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="nav-icon">
          <path d="M9 4H15C15.5523 4 16 4.44772 16 5V6H8V5C8 4.44772 8.44772 4 9 4Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M6 6H18C18.5523 6 19 6.44772 19 7V20C19 20.5523 18.5523 21 18 21H6C5.44772 21 5 20.5523 5 20V7C5 6.44772 5.44772 6 6 6Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M9 11H15" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
          <path d="M9 15H15" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>
        </svg>
        <span class="nav-label">{{ t('nav.orders') }}</span>
      </router-link>

      <router-link to="/spending" class="nav-link" :class="{ active: $route.path === '/spending' }">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="nav-icon">
          <path d="M3 7C3 6.44772 3.44772 6 4 6H18C19.6569 6 21 7.34315 21 9V17C21 18.6569 19.6569 20 18 20H6C4.34315 20 3 18.6569 3 17V7Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M16 13C16 12.4477 16.4477 12 17 12H21V15H17C16.4477 15 16 14.5523 16 14V13Z" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="nav-label">{{ t('nav.finance') }}</span>
      </router-link>

      <router-link to="/demand" class="nav-link" :class="{ active: $route.path === '/demand' }">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="nav-icon">
          <path d="M3 17L9 11L13 15L21 7" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M15 7H21V13" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="nav-label">{{ t('nav.demandForecast') }}</span>
      </router-link>

      <router-link to="/reports" class="nav-link" :class="{ active: $route.path === '/reports' }">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" class="nav-icon">
          <path d="M4 20V10" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M12 20V4" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M20 20V14" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span class="nav-label">Reports</span>
      </router-link>
    </div>

    <div class="sidebar-footer">
      <LanguageSwitcher />
      <ProfileMenu
        @show-profile-details="$emit('show-profile-details')"
        @show-tasks="$emit('show-tasks')"
      />
    </div>
  </nav>
</template>

<script setup>
import { useI18n } from '../composables/useI18n'
import { useSidebar } from '../composables/useSidebar'
import { useDarkMode } from '../composables/useDarkMode'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ProfileMenu from './ProfileMenu.vue'

defineEmits(['show-profile-details', 'show-tasks'])

const { t } = useI18n()
const { isCollapsed, isSmallScreen, effectiveCollapsed, toggleCollapsed } = useSidebar()
const { isDark, toggleDarkMode } = useDarkMode()
</script>

<style scoped>
.sidebar {
  width: 260px;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  background: #ffffff;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  transition: width 0.2s ease;
  overflow-x: hidden;
}

.sidebar.collapsed {
  width: 72px;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 1.25rem 1.25rem;
  border-bottom: 1px solid #e2e8f0;
  min-height: 70px;
}

.sidebar.collapsed .sidebar-brand {
  flex-direction: column;
  justify-content: center;
  padding: 1rem 0.5rem;
  gap: 0.625rem;
}

.brand-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.logo {
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.sidebar.collapsed .logo {
  flex: none;
  align-items: center;
}

.logo h1 {
  font-size: 1.375rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.025em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.subtitle {
  font-size: 0.813rem;
  color: #64748b;
  font-weight: 400;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar.collapsed .subtitle {
  display: none;
}

.collapse-toggle,
.theme-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  background: none;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.collapse-toggle:hover,
.theme-toggle:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.chevron-icon {
  transition: transform 0.2s ease;
}

.sidebar.collapsed .chevron-icon {
  transform: rotate(180deg);
}

.nav-links {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 0.75rem;
  flex: 1;
  overflow-y: auto;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  color: #64748b;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.938rem;
  border-radius: 6px;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.nav-icon {
  flex-shrink: 0;
}

.sidebar.collapsed .nav-label {
  display: none;
}

.nav-link:hover {
  color: #0f172a;
  background: #f1f5f9;
}

.nav-link.active {
  color: #2563eb;
  background: #eff6ff;
}

.sidebar-footer {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem 0.75rem;
  border-top: 1px solid #e2e8f0;
}

.sidebar.collapsed .sidebar-footer :deep(.language-label),
.sidebar.collapsed .sidebar-footer :deep(.profile-name) {
  display: none;
}
</style>
