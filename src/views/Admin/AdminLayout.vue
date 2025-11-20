<template>
  <div class="admin-layout">
    <Sidebar />
    <main class="admin-main">
      <router-view />
    </main>
  </div>
</template>

<script>
import Sidebar from '../../components/Sidebar.vue'

export default {
  name: 'AdminLayout',
  components: {
    Sidebar
  }
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  height: 100vh;
}

.admin-main {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  background-color: #f8f9fa;
}
</style>