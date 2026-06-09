<template>
  <article class="card event-card">
    <div>
      <p class="badge">{{ event.category }}</p>
      <h2>{{ event.title }}</h2>
      <p>{{ event.description }}</p>
      <p><strong>Дата:</strong> {{ event.date }} о {{ event.time }}</p>
      <p><strong>Місце:</strong> {{ event.location }}</p>
      <p><strong>Кількість місць:</strong> {{ event.seats }}</p>
    </div>

    <RouterLink class="button" :to="`/events/${event.id}`">
      Детальніше
    </RouterLink>
  </article>
</template>

<script setup>
defineProps({
  event: {
    type: Object,
    required: true,
  },
})
</script>
