<template>
  <section>
    <div v-if="event" class="card">
      <p class="badge">{{ event.category }}</p>
      <h1>{{ event.title }}</h1>
      <p>{{ event.description }}</p>

      <div class="info-list">
        <p><strong>Дата:</strong> {{ event.date }}</p>
        <p><strong>Час:</strong> {{ event.time }}</p>
        <p><strong>Місце:</strong> {{ event.location }}</p>
        <p><strong>Кількість місць:</strong> {{ event.seats }}</p>
        <p><strong>Зареєстровано:</strong> {{ eventRegistrations.length }}</p>
      </div>

      <RouterLink class="button" :to="`/events/${event.id}/register`">
        Зареєструватися
      </RouterLink>
      <RouterLink class="button secondary" to="/">Назад до списку</RouterLink>
    </div>

    <div v-else class="card">
      <h1>Подію не знайдено</h1>
      <RouterLink class="button" to="/">Повернутися на головну</RouterLink>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useEvents } from '../composables/useEvents'
import { useRegistration } from '../composables/useRegistration'

const route = useRoute()
const { getEventById } = useEvents()
const { getRegistrationsByEvent } = useRegistration()

const event = computed(() => getEventById(route.params.id))
const eventRegistrations = computed(() => getRegistrationsByEvent(route.params.id))
</script>
