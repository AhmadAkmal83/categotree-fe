import axios from 'axios'
import { i18n } from '@/plugins/i18n'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/v1',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use(config => {
  config.headers['X-App-Locale'] = i18n.global.locale.value

  return config
})

apiClient.interceptors.response.use(
  response => response,
  error => {
    const { t } = i18n.global

    if (error.response && error.response.status === 422) {
      const data = error.response.data

      return Promise.reject({
        isValidationError: Boolean(data.errors),
        message: data.message || t('errors.unexpected'),
        errors: data.errors || {},
      })
    }

    let fallbackMessage = t('system.errors.unexpected')

    if (!error.response) {
      fallbackMessage = t('system.errors.network')
    } else if (error.response.status >= 500) {
      fallbackMessage = t('system.errors.server')
    } else {
      fallbackMessage = error.response?.data?.message || t('system.errors.unexpected')
    }

    return Promise.reject({
      isValidationError: false,
      message: fallbackMessage,
      errors: {},
    })
  },
)

export function useApi () {
  return {
    api: apiClient,
  }
}
