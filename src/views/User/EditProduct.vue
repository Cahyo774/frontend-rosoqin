<template>
  <div class="add-product-container">
    <div class="page-header">
      <h1>Edit Produk Rosokan</h1>
      <p>Perbarui foto dan informasi rosokan Anda</p>
    </div>

    <div class="form-container">
      <form @submit.prevent="updateProduct" class="product-form">
        
        <!-- Upload Foto -->
        <div class="form-section">
          <h3>Foto Produk</h3>
          <div class="upload-area" @click="triggerFileInput" :class="{ 'has-image': productData.photo || productData.photoPreview }">
            <input 
              type="file" 
              ref="fileInput"
              @change="handleFileUpload" 
              accept="image/*"
              class="file-input"
            />

            <!-- Jika tidak ada foto -->
            <div v-if="!productData.photoPreview" class="upload-placeholder">
              <HeroIcon icon="camera" size="xl" color="secondary" />
              <p>Klik untuk upload foto rosokan</p>
              <span>Format: JPG, PNG (Maks. 2MB)</span>
            </div>

            <!-- Jika ada foto -->
            <div v-else class="image-preview">
              <img :src="productData.photoPreview" alt="Preview" />
              <button type="button" @click.stop="removeImage" class="remove-image-btn">
                <HeroIcon icon="x-mark" size="sm" color="white" />
              </button>
            </div>
          </div>
        </div>

        <!-- Informasi Produk -->
        <div class="form-section">
          <h3>Informasi Produk</h3>

          <div class="inp">
            <label for="title">Judul Produk *</label>
            <input 
              v-model="productData.title" 
              type="text" 
              id="title" 
              placeholder="Contoh: Kardus Bekas Ukuran Sedang"
              required
            />
          </div>

          <div class="inp">
            <label for="description">Deskripsi *</label>
            <textarea 
              v-model="productData.description" 
              id="description" 
              rows="4"
              placeholder="Jelaskan kondisi dan jenis rosokan Anda..."
              required
            ></textarea>
          </div>

          <div class="inp">
            <label for="category">Jenis Barang Bekas *</label>
            <select v-model="productData.category" id="category" required>
              <option value="">Pilih Jenis Barang</option>
              <option v-for="category in categories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
          </div>
        </div>

        <!-- Lokasi -->
        <div class="form-section">
          <h3>Lokasi Penjemputan</h3>

          <div class="location-input">
            <div class="inp">
              <label for="address">Alamat Lengkap *</label>
              <input 
                v-model="productData.address" 
                type="text" 
                id="address" 
                placeholder="Masukkan alamat lengkap penjemputan"
                required
                @input="onAddressManualInput"
              />
            </div>

            <div class="location-buttons">
              <button type="button" @click="getCurrentLocation" class="btn secondary">
                <HeroIcon icon="map-pin" size="sm" />
                Gunakan Lokasi Saat Ini
              </button>

              <button type="button" @click="toggleMap" class="btn secondary">
                <HeroIcon icon="map" size="sm" />
                {{ showMap ? 'Sembunyikan Peta' : 'Tampilkan Peta' }}
              </button>
            </div>

            <div class="coordinates-info" v-if="productData.latitude && productData.longitude">
              <HeroIcon icon="check-circle" size="sm" color="success" />
              <span>
                Koordinat: 
                <strong>{{ productData.latitude.toFixed(6) }}, {{ productData.longitude.toFixed(6) }}</strong>
              </span>
            </div>

            <div class="map-container" v-show="showMap">
              <div class="map-header">
                <h4>Pilih Lokasi di Peta</h4>
                <div class="map-actions">
                  <button type="button" @click="resetMap" class="btn small secondary">
                    <HeroIcon icon="arrow-path" size="xs" />
                    Reset
                  </button>
                  <button type="button" @click="showMap = false" class="btn small second">
                    <HeroIcon icon="x-mark" size="xs" />
                    Tutup
                  </button>
                </div>
              </div>
              <div id="map" ref="mapElement"></div>
              <div class="map-instruction">
                <HeroIcon icon="information-circle" size="sm" color="primary" />
                <span>Klik di peta untuk memilih lokasi penjemputan</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Submit -->
        <div class="form-actions">
          <router-link to="/user-dashboard" class="btn second">
            <HeroIcon icon="arrow-left" size="sm" />
            Kembali
          </router-link>

          <button type="submit" class="btn primary">
            <HeroIcon icon="cloud-arrow-up" size="sm" />
            Update Produk
          </button>
        </div>
      </form>
    </div>
  </div>
</template>


<script>
import { ref, reactive, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import api from "@/service/api";
import { useToast } from "vue-toastification";

export default {
  name: "EditProduct",

  setup() {
    const toast = useToast();
    const router = useRouter();
    const route = useRoute();

    const loading = ref(false);
    const productId = route.params.id;

    const productData = reactive({
      title: "",
      description: "",
      category: "",
      address: "",
      photo: null,
      photoPreview: "",
    });

    // LOAD PRODUCT DATA
    const loadProduct = async () => {
      try {
        const res = await api.get(`/produks/${productId}`);
        const p = res.data;

        productData.title = p.title;
        productData.description = p.description;
        productData.category = p.category;
        productData.address = p.address;

        // FOTO
        productData.photoPreview = p.photo_url ? p.photo_url : null;

      } catch (err) {
        toast.error("Gagal memuat data produk");
      }
    };

    onMounted(() => loadProduct());

    // HANDLE FOTO BARU
    const handleFileUpload = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      productData.photo = file;
      productData.photoPreview = URL.createObjectURL(file);
    };

    // VALIDATION
    const validateForm = () => {
      const errors = [];
      if (!productData.title.trim()) errors.push("Judul wajib diisi");
      if (!productData.description.trim()) errors.push("Deskripsi wajib diisi");
      if (!productData.category) errors.push("Kategori wajib dipilih");
      if (!productData.address.trim()) errors.push("Alamat wajib diisi");
      return errors;
    };

    // SUBMIT UPDATE
    const submitProduct = async () => {
      const errors = validateForm();
      if (errors.length) {
        errors.forEach((e) => toast.error(e));
        return;
      }

      try {
        loading.value = true;

        const formData = new FormData();
        formData.append("title", productData.title);
        formData.append("description", productData.description);
        formData.append("category", productData.category);
        formData.append("address", productData.address);

        if (productData.photo) {
          formData.append("photo", productData.photo);
        }

        // METHOD SPOOFING
        await api.post(`/produks/${productId}?_method=PUT`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        toast.success("Produk berhasil diperbarui!");
        router.push("/user-dashboard");

      } catch (err) {
        toast.error("Gagal menyimpan perubahan");
      } finally {
        loading.value = false;
      }
    };

    return {
      loading,
      productData,
      handleFileUpload,
      submitProduct,
    };
  },
};
</script>

<style scoped>
.input-field {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  margin-top: 4px;
}
</style>
