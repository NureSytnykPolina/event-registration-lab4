<template>
  <section>
    <div class="page-title">
      <h1>Зареєстровані користувачі</h1>
      <p>Список реєстрацій зберігається у localStorage.</p>
    </div>

    <div v-if="registrations.length === 0" class="card empty">
      Реєстрацій поки немає
    </div>

    <div v-else class="registrations">
      <article v-for="item in registrations" :key="item.id" class="card registration-card">
        <h2>{{ item.fullName }}</h2>
        <p><strong>Подія:</strong> {{ item.eventTitle }}</p>
        <p><strong>Email:</strong> {{ item.email }}</p>
        <p><strong>Телефон:</strong> {{ item.phone }}</p>
        <p><strong>Коментар:</strong> {{ item.comment || 'Немає коментаря' }}</p>
        <p><strong>Дата реєстрації:</strong> {{ item.createdAt }}</p>
        <button class="button danger" @click="deleteRegistration(item.id)">Видалити</button>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useRegistration } from '../composables/useRegistration'

const { registrations, deleteRegistration } = useRegistration()
</script>
