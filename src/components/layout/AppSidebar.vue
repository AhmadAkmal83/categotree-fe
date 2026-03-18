<template>
  <v-navigation-drawer
    v-model="drawer"
    :aria-label="$t('system.nav.mainNavigation')"
    temporary
  >
    <v-list nav>
      <v-list-item
        class="p-2"
        :prepend-icon="mdiHomeOutline"
        :title="$t('system.nav.home')"
        to="/"
      />
      <v-list-item
        class="p-2"
        :prepend-icon="mdiHeartPulse"
        :title="$t('system.nav.health')"
        to="/health"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { mdiHeartPulse, mdiHomeOutline } from '@mdi/js'

const drawer = defineModel()
</script>
