<template>
  <Teleport to="body">
    <div class="modal-backdrop" @click.self="$emit('close')">
      <div class="modal">
        <h2>{{ title }}</h2>
        <p>{{ message }}</p>
        <button class="button" @click="$emit('close')">Закрити</button>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'Повідомлення',
  },
  message: {
    type: String,
    required: true,
  },
})

defineEmits(['close'])
</script>
