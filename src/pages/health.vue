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
      <!-- Loading State -->
      <div v-if="isLoading" class="py-4">
        <v-progress-circular
          aria-label="Loading"
          class="text-indigo-600 dark:text-indigo-500"
          indeterminate
          size="64"
          width="6"
        />
      </div>

      <!-- Error State -->
      <div v-else-if="fetchError">
        <v-avatar
          aria-hidden="true"
          class="mb-4 text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30"
          :icon="mdiAlertCircleOutline"
          size="64"
        />
        <h1 class="text-xl font-bold text-red-600 dark:text-red-400">
          {{ fetchError }}
        </h1>
        <v-btn
          class="mt-6 bg-primary/10 text-primary dark:bg-primary/20"
          :disabled="isLoading"
          :prepend-icon="mdiRefresh"
          variant="tonal"
          @click="checkHealth"
        >
          {{ $t('system.actions.retry') }}
        </v-btn>
      </div>

      <!-- Success State -->
      <div v-else>
        <v-avatar
          aria-hidden="true"
          class="mb-4 text-green-700 bg-green-100 dark:bg-green-900/30"
          :icon="mdiCheckCircle"
          size="64"
        />
        <h1 class="text-2xl font-bold">
          {{ $t('text.systemUp') }}
        </h1>
      </div>
    </v-card>
  </v-container>
</template>

<script setup>
import { mdiAlertCircleOutline, mdiCheckCircle, mdiRefresh } from '@mdi/js'
import { onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useApi } from '@/composables/useApi'

const { api } = useApi()
const { t } = useI18n()

const isLoading = ref(true)
const fetchError = ref(null)

async function checkHealth () {
  isLoading.value = true
  fetchError.value = null

  try {
    await api.get('/health')
  } catch (error) {
    fetchError.value = error.message || t('system.errors.unexpected')
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  checkHealth()
})
</script>
