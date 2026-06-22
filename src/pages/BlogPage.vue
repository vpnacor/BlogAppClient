<script setup>
import api from '../api.js';
import { reactive, computed, onMounted } from 'vue';

import UserView from '../components/UserView.vue';
import AdminView from '../components/AdminView.vue';
import { useGlobalStore } from '../stores/global.js';

const globalStore = useGlobalStore();
const user = computed(() => globalStore.user);
const isAdmin = computed(() => globalStore.user.email === 'admin@mail.com');

const blog = reactive({ data: [], loading: false, error: null });

const fetchBlogs = async () => {
  blog.loading = true;
  blog.error = null;

  try {
    const { data } = await api.get('/post/getAllPost');

    blog.data = Array.isArray(data) ? data : data.post ?? [];
  } catch (e) {
                if (e.response?.status === 400) {
                    const errors = e.response.data?.errors;
                    const msg = Array.isArray(errors) ? errors.join('\n') : "Invalid input.";
                    notyf.error(msg);
                } else if (e.response?.status === 404 || e.response?.status === 401) {
                    notyf.error(e.response.data?.message || "Login failed.");
                } else {
                    notyf.error("Login Failed. Please contact administrator.");
                }
            }
            finally {
    blog.loading = false;
  }
};

onMounted(fetchBlogs);

const handleDelete = (id) => {
  blog.data = blog.data.filter(post => post._id !== id);
};
</script>

<template>
  <div class="catalog-chassis py-5">
    <div class="container">
      <div class="row min-vh-75 align-items-start">
        <p v-if="!user?.token" class="text-danger">Please log in to view blogs.</p>
        <p v-else-if="blog.loading">Loading blogs...</p>
        <p v-else-if="blog.error" class="text-danger">{{ blog.error }}</p>
        <p v-else-if="!blog.data.length" class="text-muted">No blogs available.</p>
        <AdminView
            v-else-if="isAdmin"
            :blogData="blog.data"
            @delete="handleDelete"
          />
        <UserView v-else :blogData="blog.data" />
      </div>
    </div>
  </div>
</template>