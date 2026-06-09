import { createRouter, createWebHistory } from 'vue-router'
import EventsView from '../views/EventsView.vue'
import EventDetailsView from '../views/EventDetailsView.vue'
import RegisterView from '../views/RegisterView.vue'
import RegistrationsView from '../views/RegistrationsView.vue'

const routes = [
  { path: '/', name: 'events', component: EventsView },
  { path: '/events/:id', name: 'event-details', component: EventDetailsView },
  { path: '/events/:id/register', name: 'register', component: RegisterView },
  { path: '/registrations', name: 'registrations', component: RegistrationsView },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
