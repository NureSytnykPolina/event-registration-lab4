<template>
  <div>
    <header class="header">
      <div class="container header-content">
        <RouterLink to="/" class="logo">Події UA</RouterLink>
        <nav class="nav">
          <RouterLink to="/">Список подій</RouterLink>
          <RouterLink to="/registrations">Зареєстровані користувачі</RouterLink>
        </nav>
      </div>
    </header>

    <main class="container main">
      <RouterView v-slot="{ Component }">
        <KeepAlive include="EventsView">
          <component :is="Component" />
        </KeepAlive>
      </RouterView>
    </main>
  </div>
</template>
