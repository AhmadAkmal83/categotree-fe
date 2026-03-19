<template>
  <v-dialog v-model="isOpen" max-width="450" persistent>
    <v-card rounded="xl">
      <v-card-title class="px-6 pt-6 font-bold text-red-600 dark:text-red-500 flex items-center gap-2">
        <v-icon :icon="mdiAlert" size="small" />
        {{ $t('categories.dialogs.deleteTitle') }}
      </v-card-title>

      <v-card-text class="px-6 py-4">
        <v-alert
          v-if="businessError"
          class="mb-4 bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400"
          :icon="mdiAlertCircle"
          variant="tonal"
        >
          {{ businessError }}
        </v-alert>

        <p>{{ $t('categories.dialogs.deleteText') }}</p>
        <p class="mt-4 p-3 bg-gray-100 dark:bg-gray-800 rounded text-center font-mono font-bold">
          {{ category?.name }}
        </p>
      </v-card-text>

      <v-card-actions class="px-6 pb-6 pt-0 flex justify-end gap-2">
        <v-btn
          class="text-gray-600 dark:text-gray-300"
          :disabled="isLoading"
          variant="text"
          @click="close"
        >
          {{ $t('system.actions.cancel') }}
        </v-btn>
        <v-btn
          class="bg-red-600 text-white dark:bg-red-500"
          :loading="isLoading"
          variant="flat"
          @click="submit"
        >
          {{ $t('system.actions.confirm') }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { mdiAlert, mdiAlertCircle } from '@mdi/js'
import { ref, watch } from 'vue'
import { useCategoryStore } from '@/stores/category'

const isOpen = defineModel({ type: Boolean, default: false })

const props = defineProps({
  category: { type: Object, default: null },
})

const store = useCategoryStore()
const isLoading = ref(false)
const businessError = ref('')

watch(isOpen, newVal => {
  if (newVal) businessError.value = ''
})

function close () {
  isOpen.value = false
}

async function submit () {
  if (!props.category) return

  businessError.value = ''
  isLoading.value = true

  try {
    await store.deleteCategory(props.category.id)
    close()
  } catch (error) {
    if (error.isValidationError !== undefined) {
      businessError.value = error.message
    }
  } finally {
    isLoading.value = false
  }
}
</script>
