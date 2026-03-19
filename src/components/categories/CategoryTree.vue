<template>
  <v-card
    class="mx-auto"
    elevation="2"
    max-width="900"
    rounded="2xl"
    width="100%"
  >
    <v-toolbar class="bg-transparent" flat>
      <v-toolbar-title class="font-bold text-xl px-2">
        {{ $t('categories.title') }}
      </v-toolbar-title>

      <v-spacer />

      <v-btn
        class="me-4 bg-indigo-600 text-white dark:bg-indigo-500"
        :disabled="Boolean(store.fetchError || store.isLoading)"
        :prepend-icon="mdiPlus"
        variant="flat"
        @click="openCreateRoot"
      >
        {{ $t('categories.add') }}
      </v-btn>
    </v-toolbar>

    <v-divider />

    <v-progress-linear
      v-if="store.isLoading"
      class="text-indigo-600 dark:text-indigo-500"
      indeterminate
    />
    <div v-else class="h-1" />

    <v-card-text class="p-4">

      <div
        v-if="!store.isLoading && store.fetchError"
        class="text-center py-12"
      >
        <v-icon class="text-red-600 dark:text-red-400" :icon="mdiAlertCircleOutline" size="64" />
        <p class="mt-4 text-red-600 dark:text-red-400 font-medium">
          {{ store.fetchError }}
        </p>
        <v-btn
          class="mt-6 bg-primary/10 text-primary dark:bg-primary/20"
          :prepend-icon="mdiRefresh"
          variant="tonal"
          @click="store.fetchTree()"
        >
          {{ $t('system.actions.retry') }}
        </v-btn>
      </div>

      <div
        v-else-if="!store.isLoading && store.categories.length === 0"
        class="text-center py-12"
      >
        <v-icon class="text-gray-400" :icon="mdiFolderOpenOutline" size="64" />
        <p class="mt-4 text-gray-500 font-medium">
          {{ $t('categories.empty') }}
        </p>
      </div>

      <v-treeview
        v-else-if="!store.isLoading"
        v-model:opened="store.expandedNodes"
        indent-lines
        item-children="children"
        item-title="name"
        item-value="id"
        :items="store.categories"
        separate-roots
      >
        <template #append="{ item }">
          <v-menu location="start">
            <template #activator="{ props }">
              <v-btn
                v-bind="props"
                class="text-gray-500 dark:text-gray-400"
                :icon="mdiDotsVertical"
                size="small"
                variant="text"
              />
            </template>

            <v-list class="min-w-[150px]" density="compact" elevation="3" rounded="lg">
              <v-list-item
                v-if="getDepth(item.path) < 4"
                :prepend-icon="mdiPlus"
                @click="openCreateChild(item)"
              >
                <v-list-item-title>{{ $t('categories.addChild') }}</v-list-item-title>
              </v-list-item>

              <v-list-item :prepend-icon="mdiPencil" @click="openEdit(item)">
                <v-list-item-title>{{ $t('system.actions.rename') }}</v-list-item-title>
              </v-list-item>

              <v-list-item :prepend-icon="mdiSwapHorizontal" @click="openMove(item)">
                <v-list-item-title>{{ $t('system.actions.move') }}</v-list-item-title>
              </v-list-item>

              <v-divider class="my-1" />

              <v-list-item
                class="text-red-600 dark:text-red-400"
                :prepend-icon="mdiDelete"
                @click="openDelete(item)"
              >
                <v-list-item-title>{{ $t('system.actions.delete') }}</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-menu>
        </template>
      </v-treeview>
    </v-card-text>

    <CategoryFormDialog
      v-model="dialogs.form"
      :category="activeCategory"
      :parent-id="activeParentId"
    />

    <CategoryMoveDialog
      v-model="dialogs.move"
      :category="activeCategory"
    />

    <CategoryDeleteDialog
      v-model="dialogs.delete"
      :category="activeCategory"
    />
  </v-card>
</template>

<script setup>
import {
  mdiAlertCircleOutline,
  mdiDelete,
  mdiDotsVertical,
  mdiFolderOpenOutline,
  mdiPencil,
  mdiPlus,
  mdiRefresh,
  mdiSwapHorizontal,
} from '@mdi/js'
import { onMounted, ref } from 'vue'
import CategoryDeleteDialog from '@/components/categories/CategoryDeleteDialog.vue'
import CategoryFormDialog from '@/components/categories/CategoryFormDialog.vue'
import CategoryMoveDialog from '@/components/categories/CategoryMoveDialog.vue'
import { useCategoryStore } from '@/stores/category'

const store = useCategoryStore()

const dialogs = ref({
  form: false,
  move: false,
  delete: false,
})

const activeCategory = ref(null)
const activeParentId = ref(null)

onMounted(() => {
  store.fetchTree()
})

/**
 * Calculates the exact nesting depth based on the strictly formatted path string.
 * @param {string} path The fully qualified category path.
 * @returns {number} The depth level.
 */
function getDepth (path) {
  if (!path) {
    return 1
  }

  return path.split(' / ').length
}

function openCreateRoot () {
  activeCategory.value = null
  activeParentId.value = null
  dialogs.value.form = true
}

function openCreateChild (category) {
  activeCategory.value = null
  activeParentId.value = category.id
  dialogs.value.form = true
}

function openEdit (category) {
  activeCategory.value = category
  activeParentId.value = null
  dialogs.value.form = true
}

function openMove (category) {
  activeCategory.value = category
  dialogs.value.move = true
}

function openDelete (categoryRaw) {
  activeCategory.value = categoryRaw
  dialogs.value.delete = true
}
</script>
