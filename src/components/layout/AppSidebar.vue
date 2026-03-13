<template>
  <v-navigation-drawer
    v-model="drawer"
    :aria-label="$t('system.nav.mainNavigation')"
    temporary
  >
    <v-list nav>
      <v-list-item
        class="p-2"
        prepend-icon="mdi-home-outline"
        :title="$t('system.nav.home')"
        to="/"
      />
      <v-list-item
        class="p-2"
        prepend-icon="mdi-heart-pulse"
        :title="$t('system.nav.health')"
        to="/health"
      />
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
const drawer = defineModel()
</script>
