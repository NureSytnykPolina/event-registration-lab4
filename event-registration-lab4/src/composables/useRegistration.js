import { computed, ref } from 'vue'
import { useLocalStorage } from './useLocalStorage'

const registrations = useLocalStorage('event-registrations', [])
const loading = ref(false)
const error = ref('')

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function useRegistration() {
  const registrationsCount = computed(() => registrations.value.length)

  function getRegistrationsByEvent(eventId) {
    return registrations.value.filter(item => item.eventId === Number(eventId))
  }

  function isUserRegistered(eventId, email) {
    return registrations.value.some(
      item => item.eventId === Number(eventId) && item.email.toLowerCase() === email.toLowerCase()
    )
  }

  async function registerUser(registrationData) {
    loading.value = true
    error.value = ''

    const newRegistration = {
      id: Date.now(),
      createdAt: new Date().toLocaleString('uk-UA'),
      ...registrationData,
    }

    // Оптимістичне оновлення інтерфейсу: запис додається одразу.
    registrations.value.push(newRegistration)

    try {
      await delay(900)

      // Імітація можливої помилки сервера.
      if (registrationData.fullName.toLowerCase().includes('error')) {
        throw new Error('Сервер відхилив реєстрацію')
      }

      return newRegistration
    } catch (err) {
      // Відкат змін у разі помилки.
      registrations.value = registrations.value.filter(item => item.id !== newRegistration.id)
      error.value = err.message || 'Помилка реєстрації'
      throw err
    } finally {
      loading.value = false
    }
  }

  function deleteRegistration(id) {
    registrations.value = registrations.value.filter(item => item.id !== id)
  }

  return {
    registrations,
    registrationsCount,
    loading,
    error,
    getRegistrationsByEvent,
    isUserRegistered,
    registerUser,
    deleteRegistration,
  }
}
