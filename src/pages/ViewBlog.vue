<script setup>
import { onBeforeMount, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';
import api from "../api";

const route = useRoute();
const blog = reactive({ data: {} });
const isLoading = ref(true);
const error = ref(null);

const placeholderImage = (title) =>
  `https://placehold.co/600x400/1F1D17/FFD244?font=Orbitron&text=${encodeURIComponent(title ?? '')}`;

const formatDate = (raw) => {
  if (!raw) return '—';
  const d = new Date(raw);
  return isNaN(d) ? raw : d.toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric'
  });
};

onBeforeMount(async () => {
  try {
    const { data } = await api.get(`/post/getSinglePost/${route.params.id}`);
    blog.data = data;
  } catch (err) {
    console.error('Failed to fetch blog:', err);
    error.value = 'Failed to load blog post.';
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div class="container blog-detail-container py-5">

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center text-muted py-5">
      <div class="spinner-border mb-3" role="status"></div>
      <p>Loading blog details...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-danger text-center py-5">
      <p>{{ error }}</p>
    </div>

    <!-- Blog Detail -->
    <div v-else class="row mx-auto gap-4 gap-md-0 blog-detail-row">

      <!-- Blog Image -->
      <div class="col-md-6 blog-detail-image-col">
        <img
          class="img-fluid rounded blog-detail-image"
          :src="blog.data.image || placeholderImage(blog.data.title)"
          :alt="blog.data.title"
          @error="$event.target.src = placeholderImage(blog.data.title)"
        />
      </div>

      <!-- Blog Info -->
      <div class="col-md-6 blog-detail-info-col d-flex flex-column gap-3">

        <div class="d-flex align-items-center gap-2 text-white blog-detail-header">
          <i class="bi bi-film fs-3 blog-detail-icon"></i>
          <h1 class="mb-0 blog-detail-title">{{ blog.data.title }}</h1>
        </div>

        <div>
          <h6 class="blog-detail-label fw-semibold">Author</h6>
          <p class="text-muted mb-0">{{ blog.data.author ?? 'Unknown' }}</p>
        </div>

        <div>
          <h6 class="blog-detail-label fw-semibold">Date Published</h6>
          <p class="text-muted mb-0">{{ formatDate(blog.data.creationDate) }}</p>
        </div>

        <div>
          <h6 class="blog-detail-label fw-semibold">Information</h6>
          <p class="text-muted mb-0">{{ blog.data.information ?? '—' }}</p>
        </div>

        <div>
          <h6 class="blog-detail-label fw-semibold">Content</h6>
          <p class="text-muted mb-0">{{ blog.data.content ?? 'No content available.' }}</p>
        </div>

        <!-- Action Buttons -->
        <div class="d-flex gap-2 mt-2">
          <router-link
            to="/blog"
            class="btn btn-outline-secondary blog-detail-back-btn"
          >
            <i class="bi bi-arrow-left me-1"></i>
            Back to Blogs
          </router-link>
        </div>

      </div>
    </div>
  </div>
</template>