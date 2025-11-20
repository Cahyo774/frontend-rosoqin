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
              <HeroIcon icon="shopping-bag" size="sm" />
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ stats.added }}</span>
              <span class="stat-label">Produk Ditambahkan</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon warning">
              <HeroIcon icon="chat-bubble" size="sm" />
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ stats.comments }}</span>
              <span class="stat-label">Komentar Ditulis</span>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon success">
              <HeroIcon icon="chart-bar" size="sm" />
            </div>
            <div class="stat-info">
              <span class="stat-number">{{ stats.sold }}</span>
              <span class="stat-label">Produk Terjual</span>
            </div>
          </div>
        </div>
      </div>

      <div class="products-section">
        <div class="section-header">
          <h2>Produk Terbaru</h2>
          <RouterLink to="/product/add" class="add-product-btn">+ Upload Barang</RouterLink>
        </div>

        <div v-if="products.length === 0" class="empty-state">
          <p>Belum ada barang yang diupload.</p>
          <RouterLink to="/product/add" class="add-first-product-btn">+ Upload Barang</RouterLink>
        </div>

        <div v-else class="products-grid">
          <ProductCard
            v-for="p in products"
            :key="p.id"
            :product="p"
            :showActions="true"
            status="active"
            @action="handleDelete"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import ProductCard from '../components/ProductCard.vue'
import HeroIcon from '../components/HeroIcon.vue'
import api from '../service/api.js'

const getUserProducts = () => api.get('/produks')
const deleteProduct = (id) => api.delete(`/produks/${id}`)

const toast = useToast()
const products = ref([])
const stats = { added: 5, comments: 12, sold: 3, views: 156 }

onMounted(async () => {
  try {
    const res = await getUserProducts()
    products.value = (res.data?.data || res.data).map(p => ({ ...p, actionText: 'Hapus' }))
  } catch (err) {
    toast.error('Gagal memuat data produk')
  }
})

const handleDelete = async (id) => {
  if (!confirm('Hapus barang ini?')) return
  await deleteProduct(id)
  products.value = products.value.filter(p => p.id !== id)
  toast.success('Barang berhasil dihapus')
}
</script>
