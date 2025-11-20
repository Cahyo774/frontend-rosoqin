<template>
  <div id="app" class="min-h-screen">
    <!-- Tidak tampilkan sidebar di halaman auth -->
    <template v-if="showAuthPages">
      <router-view />
    </template>
    
    <!-- Tampilkan layout dengan sidebar untuk halaman yang membutuhkan auth -->
    <template v-else>
      <div class="app-layout">
        <!-- Main Content -->
        <main class="main-content bg-gray-50 min-h-screen overflow-y-auto">
          <div class="dashboardgrid">
            <!-- Sidebar - Tetap di kiri -->
            <div class="kosong">
              <div class="sidebar-column">
                <Sidebar />
              </div>
            </div>
            <!-- <router-link 
              to="/product/add" 
              class="add-product-btn"
            >
              + Tambah Produk
            </router-link> -->
            
            <!-- Main Content Area -->
            <section class="main-content-column">
              <router-view />
            </section>
          </div>
        </main>
      </div>
    </template>
  </div>
</template>

<script>
import Sidebar from "./components/Sidebar.vue";
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: "App",
  components: {
    Sidebar,
  },
  setup() {
    const route = useRoute()
    
    const showAuthPages = computed(() => {
      const authRoutes = ['Welcome', 'Login', 'Register']
      return authRoutes.includes(route.name)
    })

    const user = JSON.parse(localStorage.getItem('user') || '{}')

    return {
      showAuthPages,
      user
    }
  }
};
</script>

<style>
/* Layout utama dengan flexbox */
.app-layout {
  display: flex;
  min-height: 100vh;
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.dashboardgrid {
  display: flex;
  flex: 1;
  height: 100vh; /* Pastikan mengambil full height viewport */
}

.sidebar-column {
  width: 280px; /* Lebar fixed untuk sidebar */
  min-width: 280px;
  /* background: var(--putih); */
  border-right: 1px solid var(--abu-border);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
}
.kosong {
  width: 280px; 
  min-width: 280px;
  /* background: var(--putih); */
  /* border-right: 1px solid var(--abu-border); */
  display: flex;
  flex-direction: column;
  /* position: fixed; */
  top: 0;
}

.main-content-column {
  flex: 1;
  overflow-y: auto;
  padding: 1rem;
}

/* Tombol Tambah Produk di sidebar */
.add-product-btn {
  display: block;
  margin: 1rem;
  padding: 0.75rem 1rem;
  background-color: var(--merah);
  color: white;
  text-align: center;
  border-radius: 0.5rem;
  text-decoration: none;
  font-weight: 500;
  transition: background-color 0.3s ease;
}

.add-product-btn:hover {
  background-color: #ad0c1a;
}

/* Responsive Design */
@media (max-width: 768px) {
  .dashboard-grid {
    flex-direction: column;
  }
  
  .sidebar-column {
    width: 100%;
    height: auto;
    position: static;
  }
  
  .main-content-column {
    padding: 0.5rem;
  }
}
</style>