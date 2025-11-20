import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  // Public Routes
  {
    path: '/',
    name: 'Welcome',
    component: () => import('../views/WelcomePage.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('../views/RegisterPage.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginPage.vue'),
    meta: { requiresAuth: false }
  },

  // User Routes
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/user-dashboard',
    name: 'UserDashboard',
    component: () => import('../views/UserDashboard.vue'),
    meta: { requiresAuth: true, role: 'user' }
  },
  {
    path: '/product/add',
    name: 'AddProduct',
    component: () => import('../views/User/AddProduct.vue'),
    meta: { requiresAuth: true, role: 'user' }
  },
  {
  path: '/user/edit-product/:id',
  name: 'EditProduct',
  component: () => import('../views/User/EditProduct.vue'),
  meta: { requiresAuth: true, role: 'user' },
  props: true
  },

  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: () => import('../views/ProductDetail.vue'),
    meta: { requiresAuth: true }
  },

  // Admin Routes
  {
    path: '/admin',
    name: 'Admin',
    component: () => import('../views/Admin/AdminLayout.vue'), // Buat layout untuk admin
    meta: { requiresAuth: true, role: 'admin' },
    redirect: '/admin/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('../views/Admin/AdminDashboard.vue')
      },
      {
        path: 'products',
        name: 'AdminProducts',
        component: () => import('../views/Admin/ProductManagement.vue')
      },
      {
        path: 'users',
        name: 'UserManagement',
        component: () => import('../views/Admin/UserManagement.vue')
      },
      {
        path: 'comments',
        name: 'CommentManagement',
        component: () => import('../views/Admin/CommentManagement.vue')
      },
      {
        path: 'pending-products',
        name: 'PendingProducts',
        component: () => import('../views/Admin/PendingProducts.vue')
      },
      {
        path: 'product/:id/process',
        name: 'ProcessProduct',
        component: () => import('../views/Admin/ProcessProduct.vue')
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation Guard yang Diperbaiki
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  // Jika route membutuhkan auth tapi belum login
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next('/login');
  }

  // Jika sudah login, redirect dari public routes
  if (authStore.isAuthenticated && 
      (to.path === '/login' || to.path === '/register' || to.path === '/')) {
    if (authStore.user?.role === 'admin') {
      return next('/admin/dashboard');
    } else {
      return next('/home');
    }
  }

  // Cek role permission
  if (to.meta.role && authStore.user?.role !== to.meta.role) {
    if (authStore.user?.role === 'admin') {
      return next('/admin/dashboard');
    } else {
      return next('/home');
    }
  }

  next();
})

export default router