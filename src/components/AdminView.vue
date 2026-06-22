<script setup>
import ProfileBlogCard from './ProfileBlogCard.vue';

const props = defineProps({
  blogData: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits(['delete']);

const handleDelete = (id) => {
  emit('delete', id);
};
</script>

<template>
  <div class="col-12">

    <!-- LOOP ALL POSTS -->
    <ProfileBlogCard
      v-for="post in blogData"
      :key="post._id"
      :blogData="post"
      @delete="handleDelete"
    />

  </div>
</template>