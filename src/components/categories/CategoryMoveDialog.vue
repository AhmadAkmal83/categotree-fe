<template>
  <v-dialog v-model="isOpen" max-width="500" persistent>
    <v-card rounded="xl">
      <v-form @submit.prevent="submit">
        <v-card-title class="px-6 pt-6 font-bold">
          {{ $t('categories.dialogs.moveTitle') }}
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

          <p class="mb-4 text-sm text-gray-600 dark:text-gray-300">
            <strong>{{ category?.name }}</strong>
          </p>

          <v-autocomplete
            v-model="selectedParentId"
            :error-messages="fieldErrors.parent_id"
            :item-props="itemProps"
            item-value="id"
            :items="availableParents"
            :label="$t('categories.parent')"
            variant="outlined"
            @update:model-value="clearErrors"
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
import { useI18n } from 'vue-i18n'
import { useCategoryStore } from '@/stores/category'

const isOpen = defineModel({ type: Boolean, default: false })

const props = defineProps({
  category: { type: Object, default: null },
})

const { t } = useI18n()
const store = useCategoryStore()

const selectedParentId = ref(null)
const isLoading = ref(false)
const fieldErrors = ref({})
const businessError = ref('')

const availableParents = computed(() => {
  if (!props.category) return []

  const currentPath = props.category.path
  const currentPathPrefix = `${currentPath} / `

  // 1) Calculate the maximum sub-tree depth of the category being moved.
  const descendants = store.flatCategoriesList.filter(
    cat => cat.path === currentPath || cat.path.startsWith(currentPathPrefix),
  )

  let maxSubtreeDepth = 1
  for (const desc of descendants) {
    const descDepth = desc.path.split(' / ').length
    const relativeDepth = descDepth - currentPath.split(' / ').length + 1
    if (relativeDepth > maxSubtreeDepth) {
      maxSubtreeDepth = relativeDepth
    }
  }

  // 2) Map available parents and calculate if moving here would exceed the limit of 4
  const list = store.flatCategoriesList.map(cat => {
    const isSelfOrDescendant = cat.path === currentPath || cat.path.startsWith(currentPathPrefix)
    const parentDepth = cat.path.split(' / ').length

    // The new absolute depth of the deepest child if moved to this parent
    const exceedsDepthLimit = (parentDepth + maxSubtreeDepth) > 4

    return {
      id: cat.id,
      path: cat.path,
      disabled: isSelfOrDescendant || exceedsDepthLimit,
    }
  })

  // 3) Add the Root option
  return [
    {
      id: null,
      path: t('categories.rootCategory'),
      disabled: maxSubtreeDepth > 4,
    },
    ...list,
  ]
})

function itemProps (item) {
  return {
    title: item.path,
    disabled: item.disabled,
  }
}

watch(isOpen, newVal => {
  if (newVal && props.category) {
    selectedParentId.value = props.category.parent_id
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
    await store.updateCategory(props.category.id, { parent_id: selectedParentId.value })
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
