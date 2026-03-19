<template>
  <v-dialog v-model="isOpen" max-width="500" persistent>
    <v-card rounded="xl">
      <v-form @submit.prevent="submit">
        <v-card-title class="px-6 pt-6 font-bold">
          {{ isEditing ? $t('system.actions.rename') : (parentId ? $t('categories.addChild') : $t('categories.add')) }}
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

          <v-text-field
            v-model="name"
            :error-messages="fieldErrors.name"
            :label="$t('categories.name')"
            variant="outlined"
            @input="clearErrors"
          />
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
            class="bg-indigo-600 text-white dark:bg-indigo-500"
            :loading="isLoading"
            type="submit"
            variant="flat"
          >
            {{ $t('system.actions.save') }}
          </v-btn>
        </v-card-actions>
      </v-form>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { mdiAlertCircle } from '@mdi/js'
import { computed, ref, watch } from 'vue'
import { useCategoryStore } from '@/stores/category'

const isOpen = defineModel({ type: Boolean, default: false })

const props = defineProps({
  category: { type: Object, default: null },
  parentId: { type: Number, default: null },
})

const store = useCategoryStore()

const name = ref('')
const isLoading = ref(false)
const fieldErrors = ref({})
const businessError = ref('')

const isEditing = computed(() => Boolean(props.category))

watch(isOpen, newVal => {
  if (newVal) {
    name.value = isEditing.value && props.category ? props.category.name : ''
    clearErrors()
  }
})

function clearErrors () {
  fieldErrors.value = {}
  businessError.value = ''
}

function close () {
  isOpen.value = false
}

async function submit () {
  clearErrors()
  isLoading.value = true

  try {
    // eslint-disable-next-line unicorn/prefer-ternary
    if (isEditing.value) {
      await store.updateCategory(props.category.id, { name: name.value })
    } else {
      await store.createCategory({ name: name.value, parent_id: props.parentId })
    }
    close()
  } catch (error) {
    if (error.isValidationError !== undefined) {
      if (error.isValidationError) {
        fieldErrors.value = error.errors
      } else {
        businessError.value = error.message
      }
    }
  } finally {
    isLoading.value = false
  }
}
</script>
