<template>
  <div class="dashboard-container">
    <div class="dashboard-header">
      <h1>Dashboard</h1>
      <p>Ringkasan aktivitas Anda</p>
    </div>
    <div class="dashboard-content">
      <br>
      <div class="stats-section">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon primary">
              <!-- <HeroIcon icon="shopping-bag" size="sm" /> -->
              <span class="stat-number">{{ stats.total }}</span>
            </div>
            <div class="stat-info">
              <span class="stat-label">Total Produk</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon success">
              <!-- <HeroIcon icon="check-circle" size="sm" /> -->
              <span class="stat-number">{{ stats.active }}</span>
            </div>
            <div class="stat-info">
              <span class="stat-label">Produk Aktif</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon warning">
              <!-- <HeroIcon icon="pause-circle" size="sm" /> -->
              <span class="stat-number">{{ stats.inactive }}</span>
            </div>
            <div class="stat-info">
              <span class="stat-label">Produk Tidak Aktif</span>
            </div>
          </div>
        </div>
      </div>

      <div class="products-section">
        <div class="section-header">
          <h2>{{ getSectionTitle() }}</h2>
          <RouterLink to="/product/add" class="add-product-btn">+ Upload Barang</RouterLink>
        </div>

        <div v-if="filteredProducts.length === 0" class="empty-state">
          <p v-if="activeFilter === 'all'">Belum ada barang yang diupload.</p>
          <p v-else-if="activeFilter === 'active'">Tidak ada produk aktif.</p>
          <p v-else-if="activeFilter === 'inactive'">Tidak ada produk tidak aktif.</p>
          <!-- <RouterLink to="/product/add" class="add-first-product-btn">+ Upload Barang</RouterLink> -->
        </div>

        <div v-else class="products-grid">
          <ProductCard
            v-for="p in filteredProducts"
            :key="p.id"
            :product="p"
            :showActions="true"
            :status="p.status"
            @action="handleDelete"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useToast } from 'vue-toastification'
import ProductCard from '../components/ProductCard.vue'
import HeroIcon from '../components/HeroIcon.vue'
import api from '../service/api.js'

const getUserProducts = () => api.get('/produks')
const deleteProduct = (id) => api.delete(`/produks/${id}`)

const toast = useToast()
const products = ref([])
const activeFilter = ref('all')

// Filters configuration
const filters = [
  { key: 'all', label: 'Semua Produk' },
  { key: 'active', label: 'Aktif' },
  { key: 'inactive', label: 'Tidak Aktif' }
]

// Stats data - akan dihitung berdasarkan data produk
const stats = ref({
  total: 0,
  active: 0,
  inactive: 0
})

// Filtered products based on active filter
const filteredProducts = computed(() => {
  if (activeFilter.value === 'all') {
    return products.value
  }
  return products.value.filter(product => product.status === activeFilter.value)
})

// Get product count for each filter
const getProductCount = (filterKey) => {
  if (filterKey === 'all') return products.value.length
  return products.value.filter(product => product.status === filterKey).length
}

// Get section title based on active filter
const getSectionTitle = () => {
  const filter = filters.find(f => f.key === activeFilter.value)
  return filter ? filter.label : 'Produk'
}

onMounted(async () => {
  try {
    const res = await getUserProducts()
    const productsData = res.data?.data || res.data || []
    
    // Map products and add action text
    products.value = productsData.map(p => ({ 
      ...p, 
      actionText: 'Hapus',
      // Pastikan produk memiliki status, default ke 'active' jika tidak ada
      status: p.status || 'available'
    }))

    // Calculate stats
    calculateStats(productsData)
  } catch (err) {
    console.error('Error loading products:', err)
    toast.error('Gagal memuat data produk')
  }
})

// Calculate statistics based on products data
const calculateStats = (productsData) => {
  const total = productsData.length
  const active = productsData.filter(p => p.status === 'available').length
  const inactive = productsData.filter(p => p.status === 'unavailable').length
  const sold = productsData.reduce((sum, p) => sum + (p.sold_count || 0), 0)

  stats.value = {
    total,
    active,
    inactive,
    sold
  }
}

const handleDelete = async (id) => {
  if (!confirm('Hapus barang ini?')) return
  try {
    await deleteProduct(id)
    products.value = products.value.filter(p => p.id !== id)
    
    // Recalculate stats after deletion
    calculateStats(products.value)
    
    toast.success('Barang berhasil dihapus')
  } catch (err) {
    console.error('Error deleting product:', err)
    toast.error('Gagal menghapus barang')
  }
}
</script>

<style scoped>
.filter-section {
  margin-bottom: 2rem;
}

.filter-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.5rem 1rem;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  background: #f5f5f5;
}

.stat-icon.danger {
  background-color: #fef2f2;
  color: #ef4444;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: #666;
}

.empty-state p {
  margin-bottom: 1rem;
}

.add-first-product-btn {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #3b82f6;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background-color 0.3s ease;
}

.add-first-product-btn:hover {
  background: #2563eb;
}
</style>