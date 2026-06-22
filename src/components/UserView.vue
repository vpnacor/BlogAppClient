<script setup>
import BlogCard from '../components/BlogCard.vue';

defineProps({
  blogData: { type: Array, default: () => [] }
});
</script>

<template>
  <div class="user-catalog-view catalog-view">
    <div class="row mb-5 catalog-header">
      
    </div>

    <div class="row g-4 catalog-products">
        <p v-if="!blogData.length" class="text-muted">No blogs to display.</p>
        <BlogCard
          v-else
          v-for="blog in blogData"
          :key="blog._id || blog.id"
          :blogData="blog"
        />
    </div>
  </div>
</template>