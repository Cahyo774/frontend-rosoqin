<template>
  <div class="min-h-screen bg-putih p-6">
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-2xl font-bold judul">Manajemen Produk</h1>
      <p class="text-gray-600">Kelola semua produk dari pengguna</p>
    </div>

    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div class="card p-4 rounded-lg text-center">
        <div class="text-blue-500 mb-2">
          <i class="fas fa-boxes text-3xl"></i>
        </div>
        <p class="text-2xl font-bold">{{ stats.totalProducts }}</p>
        <p class="text-gray-600">Total Produk</p>
      </div>
      <div class="card p-4 rounded-lg text-center">
        <div class="text-green-500 mb-2">
          <i class="fas fa-check-circle text-3xl"></i>
        </div>
        <p class="text-2xl font-bold">{{ stats.approvedProducts }}</p>
        <p class="text-gray-600">Disetujui</p>
      </div>
      <div class="card p-4 rounded-lg text-center">
        <div class="text-yellow-500 mb-2">
          <i class="fas fa-clock text-3xl"></i>
        </div>
        <p class="text-2xl font-bold">{{ stats.pendingProducts }}</p>
        <p class="text-gray-600">Menunggu</p>
      </div>
      <div class="card p-4 rounded-lg text-center">
        <div class="text-red-500 mb-2">
          <i class="fas fa-times-circle text-3xl"></i>
        </div>
        <p class="text-2xl font-bold">{{ stats.rejectedProducts }}</p>
        <p class="text-gray-600">Ditolak</p>
      </div>
    </div>

    <!-- Filter dan Pencarian -->
    <div class="card p-6 rounded-lg mb-6">
      <div class="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div class="flex flex-wrap gap-2">
          <button 
            class="filter-btn active-filter py-2 px-4 rounded" 
            @click="setFilter('all')"
          >
            Semua
          </button>
          <button 
            class="filter-btn bg-gray-200 py-2 px-4 rounded hover:bg-gray-300" 
            @click="setFilter('pending')"
          >
            Menunggu
          </button>
          <button 
            class="filter-btn bg-gray-200 py-2 px-4 rounded hover:bg-gray-300" 
            @click="setFilter('approved')"
          >
            Disetujui
          </button>
          <button 
            class="filter-btn bg-gray-200 py-2 px-4 rounded hover:bg-gray-300" 
            @click="setFilter('rejected')"
          >
            Ditolak
          </button>
        </div>
        <div class="flex gap-2 w-full md:w-auto">
          <input 
            type="text" 
            placeholder="Cari produk..." 
            class="p-2 border border-gray-300 rounded flex-1 md:w-64"
            v-model="searchQuery"
            @input="handleSearch"
          >
          <button class="btn-primary py-2 px-4 rounded flex items-center space-x-2">
            <i class="fas fa-search"></i>
            <span>Cari</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Tabel Produk -->
    <div class="card p-6 rounded-lg">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead>
            <tr class="border-b-2 border-gray-300">
              <th class="text-left py-3 px-4">ID</th>
              <th class="text-left py-3 px-4">Foto</th>
              <th class="text-left py-3 px-4">Nama Produk</th>
              <th class="text-left py-3 px-4">Kategori</th>
              <th class="text-left py-3 px-4">Harga</th>
              <th class="text-left py-3 px-4">Pemilik</th>
              <th class="text-left py-3 px-4">Status</th>
              <th class="text-left py-3 px-4">Tanggal Dibuat</th>
              <th class="text-left py-3 px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr 
              v-for="product in paginatedProducts" 
              :key="product.id"
              class="border-b border-gray-200 hover:bg-gray-50"
            >
              <td class="py-3 px-4 font-mono text-sm">{{ product.id }}</td>
              <td class="py-3 px-4">
                <div class="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                  <i class="fas fa-image text-gray-400"></i>
                </div>
              </td>
              <td class="py-3 px-4">
                <div>
                  <h3 class="font-bold">{{ product.title }}</h3>
                  <p class="text-gray-600 text-sm">{{ truncateText(product.description, 30) }}</p>
                </div>
              </td>
              <td class="py-3 px-4">
                <span class="bg-gray-100 text-gray-800 text-xs py-1 px-2 rounded">
                  {{ product.category }}
                </span>
              </td>
              <td class="py-3 px-4 font-bold">
                Rp {{ formatPrice(product.price) }}
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center space-x-2">
                  <div class="w-8 h-8 bg-red-700 rounded-full flex items-center justify-center text-white text-xs">
                    {{ getInitials(product.user_name) }}
                  </div>
                  <span class="text-sm">{{ product.user_name }}</span>
                </div>
              </td>
              <td class="py-3 px-4">
                <span 
                  :class="getStatusClass(product.status)"
                  class="text-xs py-1 px-2 rounded"
                >
                  {{ getStatusText(product.status) }}
                </span>
              </td>
              <td class="py-3 px-4 text-sm text-gray-600">
                {{ formatDate(product.created_at) }}
              </td>
              <td class="py-3 px-4">
                <div class="flex space-x-2">
                  <button 
                    class="text-blue-600 hover:text-blue-800 text-sm"
                    @click="viewProduct(product)"
                  >
                    <i class="fas fa-eye"></i> Lihat
                  </button>
                  <button 
                    class="text-green-600 hover:text-green-800 text-sm"
                    @click="approveProduct(product.id)"
                    v-if="product.status === 'pending'"
                  >
                    <i class="fas fa-check"></i> Setujui
                  </button>
                  <button 
                    class="text-red-600 hover:text-red-800 text-sm"
                    @click="rejectProduct(product.id)"
                    v-if="product.status === 'pending'"
                  >
                    <i class="fas fa-times"></i> Tolak
                  </button>
                  <button 
                    class="text-purple-600 hover:text-purple-800 text-sm"
                    @click="editProduct(product)"
                  >
                    <i class="fas fa-edit"></i> Edit
                  </button>
                  <button 
                    class="text-red-600 hover:text-red-800 text-sm"
                    @click="deleteProduct(product.id)"
                  >
                    <i class="fas fa-trash"></i> Hapus
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredProducts.length === 0" class="text-center py-8">
        <i class="fas fa-box-open text-4xl text-gray-400 mb-2"></i>
        <p class="text-gray-600">Tidak ada produk yang ditemukan</p>
      </div>

      <!-- Pagination -->
      <div v-if="filteredProducts.length > 0" class="flex justify-between items-center mt-6">
        <div class="text-sm text-gray-600">
          Menampilkan {{ startIndex + 1 }}-{{ endIndex }} dari {{ filteredProducts.length }} produk
        </div>
        <div class="flex space-x-2">
          <button 
            class="p-2 border border-gray-300 rounded disabled:opacity-50"
            :disabled="currentPage === 1"
            @click="prevPage"
          >
            <i class="fas fa-chevron-left"></i>
          </button>
          <button 
            v-for="page in totalPages" 
            :key="page"
            class="w-8 h-8 border border-gray-300 rounded text-sm"
            :class="currentPage === page ? 'bg-merah text-white' : 'hover:bg-gray-100'"
            @click="goToPage(page)"
          >
            {{ page }}
          </button>
          <button 
            class="p-2 border border-gray-300 rounded disabled:opacity-50"
            :disabled="currentPage === totalPages"
            @click="nextPage"
          >
            <i class="fas fa-chevron-right"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Detail/Edit Produk -->
    <div 
      v-if="showModal && selectedProduct" 
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <div class="bg-putih rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex justify-between items-center mb-6">
            <h2 class="text-xl font-bold">
              {{ isEditing ? 'Edit Produk' : 'Detail Produk' }}
            </h2>
            <button 
              class="text-gray-500 hover:text-gray-700"
              @click="closeModal"
            >
              <i class="fas fa-times"></i>
            </button>
          </div>

          <form @submit.prevent="submitForm" v-if="isEditing">
            <!-- Foto Produk -->
            <div class="mb-6">
              <label class="block text-gray-700 mb-2">Foto Produk</label>
              <div class="flex space-x-4 items-center">
                <div class="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                  <i class="fas fa-image text-gray-400"></i>
                </div>
                <button type="button" class="text-red-700 hover:text-red-900">
                  <i class="fas fa-camera"></i> Ubah Foto
                </button>
              </div>
            </div>

            <!-- Informasi Produk -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-gray-700 mb-2">Nama Produk</label>
                <input 
                  type="text" 
                  class="w-full p-3 border border-gray-300 rounded" 
                  v-model="formData.title"
                  required
                >
              </div>
              <div>
                <label class="block text-gray-700 mb-2">Kategori</label>
                <select 
                  class="w-full p-3 border border-gray-300 rounded" 
                  v-model="formData.category"
                  required
                >
                  <option value="Kardus">Kardus</option>
                  <option value="Plastik">Plastik</option>
                  <option value="Kertas">Kertas</option>
                  <option value="Logam">Logam</option>
                  <option value="Elektronik">Elektronik</option>
                  <option value="Kaca">Kaca</option>
                  <option value="Tekstil">Tekstil</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>
            </div>

            <!-- Deskripsi -->
            <div class="mb-4">
              <label class="block text-gray-700 mb-2">Deskripsi Produk</label>
              <textarea 
                class="w-full p-3 border border-gray-300 rounded h-32" 
                v-model="formData.description"
                required
              ></textarea>
            </div>

            <!-- Harga dan Status -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-gray-700 mb-2">Harga</label>
                <input 
                  type="number" 
                  class="w-full p-3 border border-gray-300 rounded" 
                  v-model="formData.price"
                  required
                >
              </div>
              <div>
                <label class="block text-gray-700 mb-2">Status</label>
                <select 
                  class="w-full p-3 border border-gray-300 rounded" 
                  v-model="formData.status"
                  required
                >
                  <option value="pending">Menunggu</option>
                  <option value="approved">Disetujui</option>
                  <option value="rejected">Ditolak</option>
                </select>
              </div>
            </div>

            <!-- Lokasi -->
            <div class="mb-6">
              <label class="block text-gray-700 mb-2">Alamat</label>
              <input 
                type="text" 
                class="w-full p-3 border border-gray-300 rounded" 
                v-model="formData.address"
                required
              >
            </div>

            <!-- Tombol Aksi -->
            <div class="flex space-x-3">
              <button 
                type="button" 
                class="flex-1 bg-gray-200 py-3 rounded hover:bg-gray-300"
                @click="closeModal"
              >
                Batal
              </button>
              <button 
                type="submit" 
                class="flex-1 btn-primary py-3 rounded"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>

          <!-- View Mode -->
          <div v-else>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Foto Produk -->
              <div>
                <div class="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                  <i class="fas fa-image text-gray-400 text-4xl"></i>
                </div>
              </div>

              <!-- Informasi Produk -->
              <div>
                <h3 class="text-xl font-bold mb-2">{{ selectedProduct.title }}</h3>
                <p class="text-gray-600 mb-4">{{ selectedProduct.description }}</p>
                
                <div class="space-y-3">
                  <div class="flex justify-between">
                    <span class="font-semibold">Kategori:</span>
                    <span class="bg-gray-100 text-gray-800 text-xs py-1 px-2 rounded">
                      {{ selectedProduct.category }}
                    </span>
                  </div>
                  <div class="flex justify-between">
                    <span class="font-semibold">Harga:</span>
                    <span class="font-bold">Rp {{ formatPrice(selectedProduct.price) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="font-semibold">Status:</span>
                    <span :class="getStatusClass(selectedProduct.status)" class="text-xs py-1 px-2 rounded">
                      {{ getStatusText(selectedProduct.status) }}
                    </span>
                  </div>
                  <div class="flex justify-between">
                    <span class="font-semibold">Pemilik:</span>
                    <span>{{ selectedProduct.user_name }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="font-semibold">Lokasi:</span>
                    <span class="text-right">{{ selectedProduct.address }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="font-semibold">Tanggal Dibuat:</span>
                    <span>{{ formatDate(selectedProduct.created_at) }}</span>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex space-x-3 mt-6">
                  <button 
                    class="flex-1 bg-gray-200 py-2 rounded hover:bg-gray-300"
                    @click="closeModal"
                  >
                    Tutup
                  </button>
                  <button 
                    class="flex-1 btn-primary py-2 rounded"
                    @click="startEditing"
                  >
                    <i class="fas fa-edit"></i> Edit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductManagement',
  data() {
    return {
      products: [],
      filter: 'all',
      searchQuery: '',
      currentPage: 1,
      itemsPerPage: 10,
      showModal: false,
      selectedProduct: null,
      isEditing: false,
      formData: {
        title: '',
        description: '',
        category: '',
        price: 0,
        address: '',
        status: 'pending'
      },
      stats: {
        totalProducts: 0,
        approvedProducts: 0,
        pendingProducts: 0,
        rejectedProducts: 0
      }
    }
  },
  computed: {
    filteredProducts() {
      let filtered = this.products;

      // Filter by status
      if (this.filter !== 'all') {
        filtered = filtered.filter(product => product.status === this.filter);
      }

      // Filter by search query
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(product => 
          product.title.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.user_name.toLowerCase().includes(query)
        );
      }

      return filtered;
    },
    paginatedProducts() {
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return this.filteredProducts.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    },
    startIndex() {
      return (this.currentPage - 1) * this.itemsPerPage;
    },
    endIndex() {
      return Math.min(this.startIndex + this.itemsPerPage, this.filteredProducts.length);
    }
  },
  mounted() {
    this.fetchProducts();
  },
  methods: {
    async fetchProducts() {
      try {
        // Simulasi data dari API
        this.products = [
          {
            id: 1,
            title: 'Kardus Bekas Packaging',
            description: 'Kardus bekas dalam kondisi baik, cocok untuk packaging',
            category: 'Kardus',
            price: 25000,
            address: 'Weslanijaksa, Pati, Central Java',
            status: 'pending',
            user_name: 'Budi Santoso',
            created_at: '2024-01-15T08:30:00Z'
          },
          {
            id: 2,
            title: 'Botol Plastik PET',
            description: 'Botol plastik PET berbagai ukuran, bersih dan siap pakai',
            category: 'Plastik',
            price: 15000,
            address: 'Weslanijaksa, Pati, Central Java',
            status: 'approved',
            user_name: 'Siti Rahayu',
            created_at: '2024-01-14T14:20:00Z'
          },
          {
            id: 3,
            title: 'Kertas HVS Bekas',
            description: 'Kertas HVS satu sisi masih bisa digunakan',
            category: 'Kertas',
            price: 8000,
            address: 'Weslanijaksa, Pati, Central Java',
            status: 'rejected',
            user_name: 'Ahmad Fauzi',
            created_at: '2024-01-13T10:15:00Z'
          }
        ];

        this.calculateStats();
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    },
    calculateStats() {
      this.stats.totalProducts = this.products.length;
      this.stats.approvedProducts = this.products.filter(p => p.status === 'approved').length;
      this.stats.pendingProducts = this.products.filter(p => p.status === 'pending').length;
      this.stats.rejectedProducts = this.products.filter(p => p.status === 'rejected').length;
    },
    setFilter(filter) {
      this.filter = filter;
      this.currentPage = 1;
    },
    handleSearch() {
      this.currentPage = 1;
    },
    viewProduct(product) {
      this.selectedProduct = { ...product };
      this.isEditing = false;
      this.showModal = true;
    },
    editProduct(product) {
      this.selectedProduct = { ...product };
      this.formData = { ...product };
      this.isEditing = true;
      this.showModal = true;
    },
    startEditing() {
      this.formData = { ...this.selectedProduct };
      this.isEditing = true;
    },
    closeModal() {
      this.showModal = false;
      this.selectedProduct = null;
      this.isEditing = false;
    },
    async submitForm() {
      try {
        // Update product in the list
        const index = this.products.findIndex(p => p.id === this.selectedProduct.id);
        if (index !== -1) {
          this.products[index] = { ...this.formData };
        }
        
        this.calculateStats();
        alert('Produk berhasil diperbarui!');
        this.closeModal();
      } catch (error) {
        console.error('Error updating product:', error);
        alert('Terjadi kesalahan saat memperbarui produk');
      }
    },
    async approveProduct(id) {
      if (confirm('Apakah Anda yakin ingin menyetujui produk ini?')) {
        const product = this.products.find(p => p.id === id);
        if (product) {
          product.status = 'approved';
          this.calculateStats();
          alert('Produk berhasil disetujui!');
        }
      }
    },
    async rejectProduct(id) {
      if (confirm('Apakah Anda yakin ingin menolak produk ini?')) {
        const product = this.products.find(p => p.id === id);
        if (product) {
          product.status = 'rejected';
          this.calculateStats();
          alert('Produk berhasil ditolak!');
        }
      }
    },
    async deleteProduct(id) {
      if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
        this.products = this.products.filter(product => product.id !== id);
        this.calculateStats();
        alert('Produk berhasil dihapus!');
      }
    },
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    },
    goToPage(page) {
      this.currentPage = page;
    },
    getStatusClass(status) {
      const classes = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'approved': 'bg-green-100 text-green-800',
        'rejected': 'bg-red-100 text-red-800'
      };
      return classes[status] || 'bg-gray-100 text-gray-800';
    },
    getStatusText(status) {
      const texts = {
        'pending': 'Menunggu',
        'approved': 'Disetujui',
        'rejected': 'Ditolak'
      };
      return texts[status] || status;
    },
    getInitials(name) {
      return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    },
    truncateText(text, length) {
      if (!text) return '';
      if (text.length <= length) return text;
      return text.substring(0, length) + '...';
    },
    formatPrice(price) {
      return new Intl.NumberFormat('id-ID').format(price);
    },
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  }
}
</script>

<style scoped>
:root {
  --merah: #D00C1C;
  --hitam: #323232;
  --putih: #FBF4E8;
  --abu: #8D8A84;
}

.bg-putih {
  background-color: var(--putih);
}

.judul {
  font-family: 'Georgia', serif;
  font-weight: bold;
}

.btn-primary {
  background-color: var(--merah);
  color: var(--putih);
  transition: all 0.3s ease;
}

.btn-primary:hover {
  background-color: #b00a18;
}

.card {
  border: 1.5px solid var(--abu);
  background-color: var(--putih);
}

.active-filter {
  background-color: var(--merah);
  color: var(--putih);
}

.filter-btn {
  transition: all 0.3s ease;
}

.bg-merah {
  background-color: var(--merah);
}
</style>