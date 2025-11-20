<template>
  <aside class="profile-sidebar p-6 border-l border-gray-200 bg-white h-full">
    <!-- Profil Pengguna -->
    <div class="text-center">
      <div class="w-24 h-24 bg-red-700 rounded-full flex items-center justify-center text-white mx-auto mb-4">
        <HeroIcon name="user" class="w-10 h-10" />
      </div>

      <h2 class="text-xl font-bold">{{ user.name || 'Pengguna' }}</h2>
      <p class="text-gray-600 text-sm mb-4">{{ user.email || 'email@domain.com' }}</p>

      <RouterLink
        to="/edit-profile"
        class="inline-flex items-center gap-2 text-red-700 hover:text-red-900 text-sm font-medium mb-4"
      >
        <HeroIcon name="pencil-square" class="w-4 h-4" />
        Edit Profil
      </RouterLink>

      <button
        @click="logout"
        class="block w-full mt-3 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
      >
        Logout
      </button>
    </div>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import HeroIcon from './HeroIcon.vue'

const router = useRouter()
const toast = useToast()
const user = JSON.parse(localStorage.getItem('user') || '{}')

const logout = () => {
  if (!confirm('Yakin ingin keluar?')) return
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  toast.success('Logout berhasil')
  router.push('/')
}
</script>

<style scoped>
.profile-sidebar {
  width: 280px;
  flex-shrink: 0;
}
</style>
