<template>
  <section>
    <div class="page-title">
      <h1>Список подій</h1>
      <p>Оберіть подію, перегляньте деталі та зареєструйтесь на участь.</p>
    </div>

    <div class="toolbar">
      <input v-model="search" placeholder="Пошук події" />
      <select v-model="category">
        <option value="">Усі категорії</option>
        <option v-for="item in categories" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>

    <div class="grid">
      <EventCard v-for="event in filteredEvents" :key="event.id" :event="event" />
    </div>

    <p v-if="filteredEvents.length === 0" class="empty">Подій не знайдено</p>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import EventCard from '../components/EventCard.vue'
import { useEvents } from '../composables/useEvents'

const { sortedEvents } = useEvents()
const search = ref('')
const category = ref('')

const categories = computed(() => [...new Set(sortedEvents.value.map(event => event.category))])

const filteredEvents = computed(() => {
  return sortedEvents.value.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.value.toLowerCase())
    const matchesCategory = !category.value || event.category === category.value
    return matchesSearch && matchesCategory
  })
})
</script>
