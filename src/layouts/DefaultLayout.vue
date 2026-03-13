<template>
  <v-app>
    <a class="skip-link bg-indigo-600 text-white dark:bg-indigo-500" href="#main-content">
      {{ $t('system.nav.skipToMainContent') }}
    </a>

    <AppSidebar v-model="drawer" />
    <AppHeader v-model="drawer" />

    <v-main id="main-content" tabindex="-1">
      <slot />
    </v-main>

    <AppFooter />
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSidebar from '@/components/layout/AppSidebar.vue'

const drawer = ref(false)
</script>

<style scoped>
.skip-link {
  position: absolute;
  top: -100px;
  inset-inline-start: 0;
  padding: 8px 16px;
  z-index: 9999;
  font-weight: bold;
  transition: top 0.2s ease-in-out;
}

.skip-link:focus {
  top: 0;
}

#main-content:focus {
  outline: none;
}
</style>
