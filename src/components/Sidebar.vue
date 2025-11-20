<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="logo">
      <div class="brand">
        <h1 class="judul">ROSOQIN</h1>
        <!-- <p class="tagline">Ubah Barang Jadi Uang</p> -->
      </div>
    </div>

    <!-- Navigation Menu -->
    <nav class="sidebar-nav">
      <ul>
        <li v-for="item in menuItems" :key="item.name">
          <router-link 
            :to="item.path" 
            class="nav-link"
            :class="{ 'active': isActiveRoute(item.path) }"
            :title="item.name"
          >
            <span class="nav-icon">
              <HeroIcon :icon="item.icon" size="sm" />
            </span>
            <span class="nav-label">{{ item.name }}</span>
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- User Profile Section -->
    <div class="sidebar-footer">
      <button 
        @click="logout" 
        class="logout-btn"
        title="Logout"
      >
        <HeroIcon icon="logout" size="xl" />
      </button>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useToast } from 'vue-toastification'
import HeroIcon from './HeroIcon.vue'

export default {
  name: 'Sidebar',
  components: {
    HeroIcon
  },
  setup() {
    const router = useRouter()
    const route = useRoute()
    const toast = useToast()

    const user = JSON.parse(localStorage.getItem('user') || '{}')
    const userRole = user.role || 'user'

    // Di dalam setup() function
    const menuItems = computed(() => {
      if (userRole === 'admin') {
        return [
          { name: 'Dashboard', path: '/admin/dashboard', icon: 'home' },
          { name: 'Manajemen Produk', path: '/admin/products', icon: 'shopping-bag' },
          { name: 'Kelola User', path: '/admin/users', icon: 'user' },
          { name: 'Kelola Komentar', path: '/admin/comments', icon: 'chat-bubble' },
          { name: 'Produk Pending', path: '/admin/pending-products', icon: 'clock' }
        ]
      } else {
        return [
          { name: 'Home', path: '/home', icon: 'home' },
          { name: 'Dashboard Saya', path: '/user-dashboard', icon: 'chart-bar' },
          { name: 'Tambah Produk', path: '/product/add', icon: 'plus' }
        ]
      }
    })

    // Perbaiki isActiveRoute untuk nested routes
    const isActiveRoute = (path) => {
      // Exact match untuk home
      if (path === '/home') {
        return route.path === '/home'
      }
      // Untuk admin routes, check jika current path dimulai dengan menu path
      return route.path.startsWith(path)
    }

    const logout = () => {
      if (!confirm('Yakin ingin keluar?')) return
      
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      toast.success('Logout berhasil')
      router.push('/')
    }

    return {
      menuItems,
      userRole,
      isActiveRoute,
      logout
    }
  }
}
</script>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  width: wrap-content;
  background-color: var(--putih);
  border-right: 1.5px solid var(--abu);
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2vh;
  border: 1px solid var(--abu-border);
}

.logo {
  width: 100%;
  display: flex;
  justify-content: center;
  padding-bottom: 1vh;
  border-bottom: 1px solid #d4c4b0;
}

.brand {
  text-align: center;
}
.judul {
  color: #D00C1C;
}
.tagline {
  color: #666;
  font-size: 0.9rem;
}

.sidebar-nav {
  flex: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow-y: auto;
}

.sidebar-nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1vh;
  align-items: center;
}

.sidebar-nav li {
  width: 100%;
  display: flex;
  justify-content: center;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  text-decoration: none;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: 1px solid var(--abu-border);
  padding: 0.75rem 1rem;
  color: var(--hitam);
}

.nav-link:hover {
  background-color: var(--abu-light);
}

.nav-link.active {
  background-color: var(--merah);
  border-color: #910d18;
  color: white;
}

.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.nav-label {
  font-weight: 500;
}

/* PERBAIKAN: Force SVG untuk mewarisi warna dari parent */
.nav-icon :deep(svg) {
  color: inherit !important;
  stroke: currentColor !important;
  fill: none !important;
}

.nav-link.active .nav-icon :deep(svg) {
  color: inherit !important;
  stroke: currentColor !important;
}

.sidebar-footer {
  width: 100%;
  display: flex;
  justify-content: center;
  padding-top: 1vh;
  border-top: 1px solid #d4c4b0;
}

.logout-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background-color: transparent;
  border: 2px solid transparent;
  border-radius: 12px;
  color: #D00C1C;
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 0;
}

.logout-btn:hover {
  background-color: rgba(208, 12, 28, 0.1);
  border-color: #D00C1C;
}

/* PERBAIKAN: Force SVG di logout button juga */
.logout-btn :deep(svg) {
  color: inherit !important;
  stroke: currentColor !important;
  fill: none !important;
}

/* Scrollbar Styling */
.sidebar-nav::-webkit-scrollbar {
  width: 4px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: transparent;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: #d4c4b0;
  border-radius: 2px;
}

.sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: #b8a89a;
}

@media (max-width: 768px) {
  .sidebar {
    border-right: none;
    border-bottom: 1.5px solid var(--abu);
    height: auto;
    padding: 1rem;
  }

  .sidebar-nav ul {
    gap: 0.5rem;
  }

  .quick-stats {
    display: none;
  }
}
</style>