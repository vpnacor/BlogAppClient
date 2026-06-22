<script setup>
import { ref, watch } from 'vue';
import ProfileBlogCard from '../components/ProfileBlogCard.vue';

const props = defineProps({
  blogData: { type: Array, default: () => [] }
});

const blogs = ref([...props.blogData]);


watch(() => props.blogData.length, () => {
  blogs.value = [...props.props.blogData];
});

const handleDelete = (deletedId) => {
  blogs.value = blogs.value.filter(blog => blog._id !== deletedId);
};

const handleUpdate = (updatedBlog) => {
  const targetId = updatedBlog._id || updatedBlog.id;
  
 
  blogs.value = blogs.value.map(blog => {
    const currentId = blog._id || blog.id;
    if (currentId === targetId) {
      return { ...blog, ...updatedBlog };
    }
    return blog;
  });
};
</script>

<template>
  <div class="user-catalog-view catalog-view">
    <div class="row mb-5 catalog-header"></div>

    <div class="row g-4 catalog-products">
      <p v-if="!blogs.length" class="text-muted">No blogs to display.</p>

      <ProfileBlogCard
        v-else
        v-for="blog in blogs"
        :key="blog._id || blog.id"
        :blogData="blog"
        @delete="handleDelete"
        @update="handleUpdate"
      />
    </div>
  </div>
</template>