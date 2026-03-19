import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useApi } from '@/composables/useApi'
import { i18n } from '@/plugins/i18n'

export const useCategoryStore = defineStore('category', () => {
  const { api } = useApi()

  const categories = ref([])
  const isLoading = ref(false)
  const expandedNodes = ref([])
  const fetchError = ref(null)

  const flatCategoriesList = computed(() => {
    const flattened = []

    function traverse (nodes) {
      for (const node of nodes) {
        flattened.push({ id: node.id, path: node.path })
        if (node.children && node.children.length > 0) {
          traverse(node.children)
        }
      }
    }

    traverse(categories.value)
    return flattened
  })

  async function fetchTree () {
    isLoading.value = true
    fetchError.value = null

    try {
      const response = await api.get('/categories')
      categories.value = response.data.data
    } catch (error) {
      fetchError.value = error.message || i18n.global.t('system.errors.unexpected')
    } finally {
      isLoading.value = false
    }
  }

  /**
   * Creates a new category (root or child).
   * @param {object} payload { name: string, parent_id?: number|null }
   */
  async function createCategory (payload) {
    const response = await api.post('/categories', payload)
    await fetchTree()
    return response
  }

  /**
   * Updates an existing category (rename or move).
   * @param {number|string} id
   * @param {object} payload { name?: string, parent_id?: number|null }
   */
  async function updateCategory (id, payload) {
    const response = await api.patch(`/categories/${id}`, payload)
    await fetchTree()
    return response
  }

  /**
   * Deletes a category and all its descendants.
   * @param {number|string} id
   */
  async function deleteCategory (id) {
    const response = await api.delete(`/categories/${id}`)
    await fetchTree()
    return response
  }

  return {
    categories,
    isLoading,
    expandedNodes,
    fetchError,
    flatCategoriesList,
    fetchTree,
    createCategory,
    updateCategory,
    deleteCategory,
  }
})
