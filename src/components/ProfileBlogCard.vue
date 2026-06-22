<script setup>
import { ref } from 'vue';
import EditPost from "./EditPost.vue";
import api from '../api.js';
import { useGlobalStore } from '../stores/global';

const props = defineProps({
  blogData: {
    type: Object,
    required: true
  },
  fetchProducts: {
    type: Function,
    default: () => {}
  }
});

const emit = defineEmits(['update', 'delete']);

const store = useGlobalStore();
const showEdit = ref(false);
const isDeleting = ref(false); 

const placeholderImage = (title) =>
  `https://placehold.co/600x400/36454F/000000?font=Orbitron&text=${encodeURIComponent(title || 'Blog Image')}`;

const truncate = (text, length = 160) =>
  text?.length > length ? text.slice(0, length) + '…' : (text ?? '');

const formatDate = (raw) => {
  if (!raw) return '—';
  const d = new Date(raw);
  return isNaN(d) ? raw : d.toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric'
  });
};

const handleEditSuccess = () => {
  showEdit.value = false;
  props.fetchProducts();
  emit('update', props.blogData);
};

const deletePost = async () => {
  isDeleting.value = true;  

  try {
    await api.delete(`/post/deletePost/${props.blogData._id}`, {
      headers: { Authorization: `Bearer ${store.user.token}` }
    });
    
    emit('delete', props.blogData._id);  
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
    isDeleting.value = false;  
  }
};
</script>

<template>
  <div class="essay-list">
    <article class="essay-card mb-5">
      <div class="row g-4 align-items-start">
        <div class="col-md">
          <div class="mb-2 d-flex align-items-center gap-2">
            <span class="category-tag">General</span>
            <span class="small text-secondary">{{ blogData.author ?? 'Unknown Author' }}</span>
          </div>

          <h3 class="essay-title">{{ blogData.title }}</h3>
          <h4 class="text-muted-custom mb-3">{{ truncate(blogData.information, 160) }}</h4>
          <p class="text-muted-custom mb-3">{{ truncate(blogData.content, 160) }}</p>

          <div class="d-flex justify-content-between align-items-center">
            <span class="small text-secondary fst-italic">
              Published {{ formatDate(blogData.creationDate) }}
            </span>

            <div class="d-flex gap-3 align-items-center">
              <span
                class="material-symbols-outlined text-secondary cursor-pointer icon-btn text-hover-primary"
                title="Edit Blog"
                @click="showEdit = true"
              >edit</span>

              <!-- ✅ @click wired up, disabled while request is in-flight -->
              <span
                class="material-symbols-outlined text-secondary cursor-pointer icon-btn text-hover-danger"
                :class="{ 'opacity-50 pe-none': isDeleting }"
                title="Delete Blog"
                @click="deletePost"
              >delete</span>

              <span
                class="material-symbols-outlined text-secondary cursor-pointer icon-btn"
                :id="`likeBtn-${blogData.id}`"
              >favorite</span>

              <span class="material-symbols-outlined text-secondary cursor-pointer icon-btn">share</span>
            </div>
          </div>
        </div>

        <div class="col-md-auto essay-image-container" style="width: 200px;">
          <div class="overflow-hidden rounded-3">
            <img
              :alt="blogData.title"
              class="essay-image"
              :src="blogData.image || placeholderImage(blogData.title)"
              @error="(e) => e.target.src = placeholderImage(blogData.title)"
            />
          </div>
        </div>
      </div>
      <hr class="my-5"/>
    </article>

    <EditPost
      v-if="showEdit"
      :blogData="blogData"
      @edit-success="handleEditSuccess"
      @close="showEdit = false"
    />
  </div>
</template>

<style scoped>
.category-tag {
  background-color: #eceef0;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #45464d;
  display: inline-block;
}

.essay-image {
  width: 100%;
  height: 128px;
  object-fit: cover;
  border-radius: 8px;
  transition: transform 0.5s ease;
}

.essay-card:hover .essay-image {
  transform: scale(1.05);
}

.essay-title {
  font-family: 'Source Serif 4', serif;
  font-weight: 600;
  font-size: 24px;
  line-height: 1.3;
  margin-bottom: 8px;
  transition: color 0.3s ease;
}

.essay-card:hover .essay-title {
  color: #000000;
}

.material-symbols-outlined {
  vertical-align: middle;
  font-size: 20px;
}

.cursor-pointer {
  cursor: pointer;
}

.icon-btn {
  transition: color 0.2s ease, transform 0.1s ease;
}

.icon-btn:active {
  transform: scale(0.9);
}

.text-hover-primary:hover {
  color: #0d6efd !important;
}

.text-hover-danger:hover {
  color: #dc3545 !important;
}

.text-muted-custom {
  color: #45464d;
}

/* Prevent clicks while a delete request is pending */
.pe-none {
  pointer-events: none;
}

hr {
  border-color: #c6c6cd;
  opacity: 1;
}

@media (max-width: 768px) {
  .essay-image-container {
    width: 100% !important;
    margin-top: 16px;
  }
}
</style>