<template>
  <v-container class="h-full flex items-center justify-center" fluid>
    <v-card
      aria-atomic="true"
      aria-live="polite"
      class="py-8 px-6 text-center flex flex-col justify-center"
      elevation="4"
      max-width="400"
      rounded="2xl"
      width="100%"
    >
      <v-avatar
        aria-hidden="true"
        class="mb-4 text-green-700 bg-green-100 dark:bg-green-900/30"
        icon="mdi-check-circle"
        size="64"
      />

      <h1 class="text-2xl font-bold">
        {{ $t('text.systemUp') }}
      </h1>
    </v-card>
  </v-container>
</template>
