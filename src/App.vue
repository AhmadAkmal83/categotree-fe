<template>
  <DefaultLayout :key="uiStore.currentLocale.code">
    <router-view />
  </DefaultLayout>
</template>

<script setup>
import { watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { useTheme } from 'vuetify'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { useUiStore } from '@/stores/ui'

const { locale, t } = useI18n()
const route = useRoute()
const theme = useTheme()
const uiStore = useUiStore()

if (uiStore.theme) {
  theme.change(uiStore.theme)
}

if (uiStore.locale) {
  locale.value = uiStore.locale
} else {
  uiStore.setLocale(locale.value)
}

watchEffect(() => {
  document.documentElement.lang = uiStore.currentLocale.code
  document.documentElement.dir = uiStore.currentLocale.dir

  const baseTitle = t('text.sandbox')
  document.title = route.meta.titleKey ? `${t(route.meta.titleKey)} | ${baseTitle}` : baseTitle
})
</script>
