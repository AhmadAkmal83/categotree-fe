import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { supportedLocales } from '@/plugins/i18n'

export const useUiStore = defineStore('ui', () => {
  const theme = ref(localStorage.getItem('ui-theme') || null)
  const locale = ref(localStorage.getItem('ui-locale') || null)

  const currentLocale = computed(() => {
    return supportedLocales.find(loc => loc.code === locale.value) || supportedLocales[0]
  })

  function setTheme (newTheme) {
    theme.value = newTheme
    localStorage.setItem('ui-theme', newTheme)
  }

  function setLocale (newLocale) {
    locale.value = newLocale
    localStorage.setItem('ui-locale', newLocale)
  }

  return {
    theme,
    locale,
    currentLocale,
    setTheme,
    setLocale,
  }
})
