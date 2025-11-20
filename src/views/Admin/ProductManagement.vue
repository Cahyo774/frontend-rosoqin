<template>
    <div class="p-6">
        <h1 class="text-2xl font-bold mb-6">Manajemen Produk</h1> <br>    
    <!-- FORM TAMBAH / EDIT -->
        <div class="mb-6 p-4 bg-white rounded-lg border">

        <h2 class="text-xl font-semibold mb-3">
            {{ formMode === 'add' ? 'Tambah Produk' : 'Edit Produk' }}
        </h2>

        <div class="grid grid-cols-2 gap-4">

            <div>
            <label>Title</label>
            <input v-model="form.title" type="text" class="input border border-gray-300">
            </div>

            <div>
            <label>Deskripsi</label>
            <input v-model="form.description" type="text" class="input border border-gray-300">
            </div>

            <div>
            <label>Category</label>
            <select v-model="form.category" class="input border border-gray-300">
                <option>Kardus</option>
                <option>Plastik</option>
                <option>Kertas</option>
                <option>Logam</option>
                <option>Elektronik</option>
                <option>Kaca</option>
                <option>Tekstil</option>
                <option>Lainnya</option>
            </select>
            </div>

            <div>
            <label>Price</label>
            <input v-model="form.price" type="number" class="input border border-gray-300">
            </div>

            <div>
            <label>Status</label>
            <select v-model="form.status" class="input border border-gray-300">
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
            </select>
            </div>

            <div>
            <label>Address</label>
            <textarea v-model="form.address" class="input border border-gray-300"></textarea>
            </div>

            <div>
            <label>Photo URL</label>
            <input v-model="form.photo_url" type="text" class="input border border-gray-300">
            </div>

            <div v-if="form.photo_url">
            <label>Preview</label><br>
            <img :src="form.photo_url" class="w-24 h-24 object-cover border rounded">
            </div>

        </div>

        <div class="mt-4 flex gap-3">
            <button @click="submitForm" class="btn second">
            {{ formMode === 'add' ? 'Tambah' : 'Update' }}
            </button>

            <button @click="resetForm" class="btn red" v-if="formMode === 'edit'">
            Batal Edit
            </button>
        </div>

    </div>

    <br>

    <div class="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table class="min-w-full text-sm border border-gray-200">
        <thead class="bg-gray-100 text-gray-700 text-left border border-gray-200">
          <tr class="border border-gray-200">
            <th class="p-4 border border-gray-200">ID</th>
            <th class="p-4 border border-gray-200">Title</th>
            <th class="p-4 border border-gray-200">Deskripsi</th>
            <th class="p-4 border border-gray-200">Category</th>
            <th class="p-4 border border-gray-200">Price</th>
            <th class="p-4 border border-gray-200">Status</th>
            <th class="p-4 border border-gray-200">Address</th>
            <th class="p-4 border border-gray-200">User</th>
            <th class="p-4 border border-gray-200">Photo</th>
          </tr>
        </thead>

        <tbody class="border border-gray-200">
          <tr
            v-for="produk in produks"
            :key="produk.id"
            class="border-t hover:bg-gray-50 transition cursor-pointer"
            @click="loadToForm(produk)"
          >
            <td class="p-4 border border-gray-200 font-medium">{{ produk.id }}</td>
            <td class="p-4 border border-gray-200">{{ produk.title }}</td>
            <td class="p-4 border border-gray-200">{{ produk.description }}</td>
            <td class="p-4 border border-gray-200">{{ produk.category }}</td>
            <td class="p-4 border border-gray-200">Rp {{ produk.price }}</td>
            <td class="p-4 border border-gray-200">{{ produk.status}}</td>
            <td class="p-4 border border-gray-200 max-w-xs break-words">{{ produk.address }}</td>
            <td class="p-4 border border-gray-200">{{ produk.user.name }}</td>
            <td class="p-4 border border-gray-200">
              <img
                :src="produk.photo_url"
                class="foto-pro object-cover rounded-md border shadow-sm"
              />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
    name: "ProdukManagement",
    data() {
        return {
        produks: [],

        formMode: "add",

            form: {
                id: null,
                title: "",
                description: "",
                category: "",
                price: 0,
                status: "available",
                address: "",
                photo_url: "",
            },
        };
    },
  mounted() {
    this.fetchProduk();
  },
  methods: {
    async fetchProduk() {
      try {
        const response = await axios.get("http://localhost:8000/api/produks");
        this.produks = response.data;
      } catch (error) {
        console.error("Gagal memuat produk", error);
      }
    },
    loadToForm(produk) {
      this.formMode = "edit";
      this.form = { ...produk };
    },

    resetForm() {
      this.formMode = "add";
      this.form = {
        id: null,
        title: "",
        description: "",
        category: "",
        price: 0,
        status: "available",
        address: "",
        photo_url: "",
      };
    },

    async submitForm() {
      if (this.formMode === "add") {
        await axios.post("http://localhost:8000/api/produks", this.form);
      } else {
        await axios.put(`http://localhost:8000/api/produks/${this.form.id}`, this.form);
      }

      this.fetchProduk();
      this.resetForm();
    },

  },
};
</script>

<style>
.foto-pro {
  width: 100px !important;
  height: 100px !important;
}

.input {
  width: 100%;
  padding: 8px;
  border: 1px solid var(--abu);
  border-radius: 6px;
  margin-top: 5px;
}

label {
  font-weight: 600;
}

.btn {
  padding: 8px 20px;
  border-radius: 6px;
  font-weight: bold;
}
</style>
