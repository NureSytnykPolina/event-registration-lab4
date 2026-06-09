import { computed, ref } from 'vue'

const events = ref([
  {
    id: 1,
    title: 'Frontend Workshop Vue 3',
    date: '2026-06-18',
    time: '12:00',
    location: 'Харків / онлайн',
    category: 'Програмування',
    seats: 30,
    description: 'Практичний воркшоп зі створення сучасних SPA-застосунків на Vue 3, Composition API та Vue Router.',
  },
  {
    id: 2,
    title: 'JavaScript Meetup',
    date: '2026-06-24',
    time: '16:30',
    location: 'Київ / онлайн',
    category: 'JavaScript',
    seats: 50,
    description: 'Зустріч для розробників, присвячена сучасним можливостям JavaScript та практичним підходам у frontend-розробці.',
  },
  {
    id: 3,
    title: 'UI/UX Design Day',
    date: '2026-07-02',
    time: '14:00',
    location: 'Львів',
    category: 'Дизайн',
    seats: 25,
    description: 'Подія про принципи побудови зручних інтерфейсів, роботу з користувацьким досвідом та дизайн-системами.',
  },
  {
    id: 4,
    title: 'Web Career Conference',
    date: '2026-07-10',
    time: '11:00',
    location: 'Одеса / онлайн',
    category: 'Карʼєра',
    seats: 100,
    description: 'Конференція для студентів та початківців, які хочуть розвиватися у сфері веброзробки.',
  },
])

export function useEvents() {
  const sortedEvents = computed(() =>
    [...events.value].sort((a, b) => new Date(a.date) - new Date(b.date))
  )

  function getEventById(id) {
    return events.value.find(event => event.id === Number(id))
  }

  return {
    events,
    sortedEvents,
    getEventById,
  }
}
