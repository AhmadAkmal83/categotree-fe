<template>
  <v-app-bar elevation="1">
    <v-app-bar-nav-icon
      :aria-expanded="Boolean(drawer)"
      :aria-label="$t('system.actions.toggleNavigation')"
      @click="drawer = !drawer"
    />

    <v-app-bar-title class="font-bold">
      {{ $t('text.sandbox') }}
    </v-app-bar-title>

    <v-spacer />

    <v-btn
      :aria-label="$t('system.actions.toggleTheme')"
      class="me-2"
      icon
      @click="toggleTheme"
    >
      <v-icon aria-hidden="true" :icon="isDark ? mdiWeatherNight : mdiWeatherSunny" />
    </v-btn>

    <v-menu>
      <template #activator="{ props }">
        <v-btn
          v-bind="props"
          :aria-label="$t('system.actions.changeLanguage')"
          class="uppercase"
          variant="text"
        >
          {{ uiStore.currentLocale.code }}
          <v-icon aria-hidden="true" end :icon="mdiChevronDown" />
        </v-btn>
      </template>

      <v-list>
        <v-list-item
          v-for="loc in supportedLocales"
          :key="loc.code"
          :active="uiStore.currentLocale.code === loc.code"
          :dir="loc.dir"
          :lang="loc.code"
          @click="setLanguage(loc)"
        >
          <v-list-item-title class="px-2">{{ loc.name }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-menu>
  </v-app-bar>
</template>

<script setup>
import { mdiChevronDown, mdiWeatherNight, mdiWeatherSunny } from '@mdi/js'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTheme } from 'vuetify'
import { supportedLocales } from '@/plugins/i18n'
import { useUiStore } from '@/stores/ui'

const drawer = defineModel()
const theme = useTheme()
const uiStore = useUiStore()
const { locale } = useI18n()

const isDark = computed(() => theme.global.current.value.dark)

function toggleTheme () {
  theme.toggle()
  uiStore.setTheme(theme.global.name.value)
}

function setLanguage (selectedLocale) {
  locale.value = selectedLocale.code
  uiStore.setLocale(selectedLocale.code)
}
</script>
