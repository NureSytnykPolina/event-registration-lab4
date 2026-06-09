<template>
  <section>
    <div v-if="event" class="card form-card">
      <h1>Реєстрація на подію</h1>
      <p><strong>Подія:</strong> {{ event.title }}</p>
      <p><strong>Дата:</strong> {{ event.date }} о {{ event.time }}</p>

      <form @submit.prevent="submitForm" class="form">
        <label>
          ПІБ
          <input v-model="form.fullName" type="text" placeholder="Введіть ПІБ" />
          <span v-if="errors.fullName">{{ errors.fullName }}</span>
        </label>

        <label>
          Email
          <input v-model="form.email" type="email" placeholder="example@gmail.com" />
          <span v-if="errors.email">{{ errors.email }}</span>
        </label>

        <label>
          Телефон
          <input v-model="form.phone" type="text" placeholder="+380..." />
          <span v-if="errors.phone">{{ errors.phone }}</span>
        </label>

        <label>
          Коментар
          <textarea v-model="form.comment" placeholder="Додаткова інформація"></textarea>
        </label>

        <p v-if="error" class="error-message">{{ error }}</p>

        <button class="button" type="submit" :disabled="loading">
          {{ loading ? 'Реєстрація...' : 'Зареєструватися' }}
        </button>
      </form>
    </div>

    <div v-else class="card">
      <h1>Подію не знайдено</h1>
      <RouterLink class="button" to="/">Повернутися на головну</RouterLink>
    </div>

    <RegistrationModal
      v-if="showModal"
      title="Реєстрацію виконано"
      message="Ваші дані збережено. Реєстрація відображена у списку зареєстрованих користувачів."
      @close="goToRegistrations"
    />
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import RegistrationModal from '../components/RegistrationModal.vue'
import { useEvents } from '../composables/useEvents'
import { useRegistration } from '../composables/useRegistration'

const route = useRoute()
const router = useRouter()
const { getEventById } = useEvents()
const { registerUser, isUserRegistered, loading, error } = useRegistration()

const event = computed(() => getEventById(route.params.id))
const showModal = ref(false)

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  comment: '',
})

const errors = reactive({
  fullName: '',
  email: '',
  phone: '',
})

function validateForm() {
  errors.fullName = ''
  errors.email = ''
  errors.phone = ''

  if (!form.fullName.trim()) {
    errors.fullName = 'ПІБ є обовʼязковим'
  }

  if (!form.email.trim()) {
    errors.email = 'Email є обовʼязковим'
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Введіть коректний email'
  } else if (isUserRegistered(route.params.id, form.email)) {
    errors.email = 'Користувач із таким email вже зареєстрований на цю подію'
  }

  if (!form.phone.trim()) {
    errors.phone = 'Телефон є обовʼязковим'
  } else if (form.phone.length < 7) {
    errors.phone = 'Телефон занадто короткий'
  }

  return !errors.fullName && !errors.email && !errors.phone
}

async function submitForm() {
  if (!validateForm() || !event.value) return

  try {
    await registerUser({
      eventId: event.value.id,
      eventTitle: event.value.title,
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      comment: form.comment,
    })

    showModal.value = true
  } catch (err) {
    console.error(err)
  }
}

function goToRegistrations() {
  showModal.value = false
  router.push('/registrations')
}
</script>
