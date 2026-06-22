<script setup>
import { useGlobalStore } from '../stores/global';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const store = useGlobalStore();
const { user } = storeToRefs(store);



const props = defineProps({
  blogData: {
    type: Object,
    required: true
  }
});

const placeholderImage = (title) =>
  `https://placehold.co/600x400/36454F/000000?font=Orbitron&text=${encodeURIComponent(title || 'Blog Image')}`;

const truncate = (text, length = 120) =>
  text?.length > length ? text.slice(0, length) + '…' : (text ?? '');

const formatDate = (raw) => {
  if (!raw) return '—';
  const d = new Date(raw);
  return isNaN(d) ? raw : d.toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric'
  });
};

const getInitials = (name) => {
  if (!name) return '?';
  return name.trim().split(/\s+/).map(w => w[0].toUpperCase()).slice(0, 2).join('');
};
</script>

<template>
  <main class="container-fluid mt-5">
    <div class="reading-column">
      <article class="card-editorial ">

        <div class="p-4 d-flex align-items-center justify-content-between ">
          <div class="d-flex align-items-center gap-3 ">
            <div class="profile-img d-flex align-items-center justify-content-center fw-semibold">
              {{ getInitials(blogData.author) }}
            </div>
            <div>
              <h1 class="headline-font fs-4 mb-0 fw-semibold">
                {{ blogData.author ?? 'Unknown Author' }}
              </h1>
              <div class="d-flex align-items-center">
                <small class="text-secondary">
                  {{ formatDate(blogData.creationDate) }}
                </small>
              </div>
            </div>
          </div>
          <button class="btn btn-follow">Follow</button>
        </div>

        <div class="hero-aspect-ratio">
          <img
            class="hero-img"
            :src="blogData.image || placeholderImage(blogData.title)"
            :alt="blogData.title"
            @error="(e) => e.target.src = placeholderImage(blogData.title)"
          />
        </div>

        <div class="p-4">
          <h2 class="headline-font h2-editorial text-dark mb-3">
            {{ blogData.title }}
          </h2>
          <p class="body-lg-editorial fst-italic mb-3">
            {{ truncate(blogData.content, 160) }}
          </p>
          <router-link
            class="btn btn-outline-primary"
            :to="`/post/getSinglePost/${blogData._id}`"
            target="_blank">
            Read more
          </router-link>
        </div>

        <div class="px-4 py-3 border-top d-flex align-items-center justify-content-between">
          <div class="d-flex gap-4">
            <button class="interaction-btn" id="likeBtn">
           
              <span class="fw-medium">Like</span>
            </button>
            <button class="interaction-btn">
            
              <span class="fw-medium">Comment</span>
            </button>
            <button class="interaction-btn">
             
              <span class="fw-medium">Share</span>
            </button>
          </div>
          <button class="interaction-btn">
          
          </button>
        </div>

        <div class="comment-input-container">
          <div class="user-placeholder">
            <span class="material-symbols-outlined text-secondary">{{ getInitials(user.username) }}</span>
          </div>
          <div class="comment-input-wrapper">
            <input class="comment-input" placeholder="Add a comment..." type="text" />
            <button class="post-btn-inline">Post</button>
          </div>
        </div>

      </article>
    </div>
  </main>
</template>

<style scoped>


.headline-font {
  font-family: 'Source Serif 4', serif;
}

.reading-column {
  max-width: 720px;
  margin: 0 auto;
}

.card-editorial {
  border: 1px solid #e2e8f0; 
  border-radius: 0.75rem;
  box-shadow: 0px 10px 25px -5px rgba(0, 0, 0, 0.1), 
              0px 4px 12px -6px rgba(0, 0, 0, 0.1);     
  overflow: hidden;
  background-color: #ffffff;
}

.profile-img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.hero-aspect-ratio {
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s ease;
}

.hero-img:hover {
  transform: scale(1.05);
}

.material-symbols-outlined {
  font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
  vertical-align: middle;
  font-size: 20px;
}

.btn-follow {
  border-radius: 50rem;
  padding: 0.375rem 1.5rem;
  font-size: 14px;
  font-weight: 500;
  border: 1px solid var(--outline-variant);
  background: transparent;
  color: var(--on-surface);
  transition: background-color 0.2s;
}

.btn-follow:hover {
  background-color: var(--surface-container-low);
}

.interaction-btn {
  background: none;
  border: none;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #515f74;
  font-size: 14px;
  transition: color 0.2s;
}

.interaction-btn:hover {
  color: var(--primary-color);
}

.dot-separator {
  width: 4px;
  height: 4px;
  background-color: var(--outline-variant);
  border-radius: 50%;
  display: inline-block;
  margin: 0 8px;
}

.comment-input-container {
  background-color: var(--surface-container-low);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 16px;
}

.comment-input-wrapper {
  position: relative;
  flex-grow: 1;
}

.comment-input {
  width: 100%;
  padding: 0.5rem 1rem;
  border-radius: 50rem;
  border: 1px solid #E2E8F0;
  background-color: var(--surface-container-lowest);
  font-size: 14px;
}

.comment-input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.05);
}

.user-placeholder {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #e0e3e5;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--outline-variant);
}

.post-btn-inline {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  border: none;
  background: none;
  color: var(--primary-color);
  font-weight: 600;
  font-size: 12px;
  opacity: 0;
  transition: opacity 0.2s;
}

.post-btn-inline.visible {
  opacity: 1;
}

/* Typography sizing overrides */
.h2-editorial {
  font-size: 32px;
  font-weight: 600;
  line-height: 40px;
  letter-spacing: -0.01em;
}

.body-lg-editorial {
  font-size: 18px;
  line-height: 30px;
  color: var(--on-surface-variant);
}

.body-md-editorial {
  font-size: 16px;
  line-height: 26px;
}
</style>