<script setup>
import { useGlobalStore } from '../stores/global';
import { storeToRefs } from 'pinia';
import api from '../api.js';
import { reactive, ref, computed, onMounted } from 'vue';
import ProfileUserView from '../components/ProfileUserView.vue';

const store = useGlobalStore();
const { user } = storeToRefs(store);
const showModal = ref(false);
const newPost = reactive({ title: '', content : '', information: '' });
const isSubmitting = ref(false);


const getInitials = (name) => {
  if (!name) return '?';
  return name.trim().split(/\s+/).map(w => w[0].toUpperCase()).slice(0, 2).join('');
};

const blog = reactive({ data: [], loading: false, error: null });

const fetchBlogs = async () => {
  if (!user.value?.token) return;
  blog.loading = true;
  blog.error = null;
  try {
    const { data } = await api.get('/post/getAllMyPost');
    blog.data = Array.isArray(data) ? data : data.post ?? [];
  } catch (err) {
    blog.error = err.message ?? 'Failed to fetch blogs.';
  } finally {
    blog.loading = false;
  }
};

onMounted(fetchBlogs);





const isEnabled = computed(() =>
  newPost.title.trim() !== '' && newPost.content.trim() !== '' && newPost.information.trim() !== '');

const openModal = () => {
  newPost.title = '';
  newPost.content = '';
  newPost.information = '';
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
};


const submitPost = async () => {
  if (!isEnabled.value || isSubmitting.value) return;

  isSubmitting.value = true;

  try {
    const response = await api.post('/post/addPost', {
      title: newPost.title,
      content: newPost.content,
      information: newPost.information
    });


    await fetchBlogs();
    closeModal();
  } catch (err) {
    console.error('Failed to submit post:', err);
    console.log(err.response?.data);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<template>
  <div style="font-family: 'Inter', sans-serif; background-color: #f7f9fb; color: #191c1e; -webkit-font-smoothing: antialiased; min-height: 100vh;">
    <main class="container py-5">

      <section class="reading-column text-center mb-5">
        <div class="mb-3">
          <img
            v-if="user.profilePicture"
            :src="user.profilePicture"
            alt="Profile"
            class="profile-image"
          />
          <div v-else class="profile-image d-flex align-items-center justify-content-center">
            {{ getInitials(user.username) }}
          </div>
        </div>
        <h1 class="font-serif display-5 fw-bold mb-2">{{ user.username }}</h1>
        <p class="font-serif fs-4 text-muted-custom fst-italic mb-4">
          "Architecture Critic &amp; Essayist. Exploring the intersection of light, space, and the human spirit."
        </p>
        <div class="d-flex justify-content-center gap-3">
          <button class="btn btn-primary-custom">Follow</button>
          <button class="btn btn-outline-custom">Message</button>
        </div>
      </section>

      <section class="reading-column border-top border-bottom py-4 mb-5">
        <div class="d-flex justify-content-around align-items-center">
          <div class="text-center">
            <div class="font-serif fs-4 fw-bold">12.4k</div>
            <div class="small text-uppercase tracking-wider text-muted-custom fw-semibold" style="letter-spacing: 0.1em;">Followers</div>
          </div>
          <div class="stats-divider"></div>
          <div class="text-center">
            <div class="font-serif fs-4 fw-bold">842</div>
            <div class="small text-uppercase tracking-wider text-muted-custom fw-semibold" style="letter-spacing: 0.1em;">Following</div>
          </div>
          <div class="stats-divider"></div>
          <div class="text-center">
            <div class="font-serif fs-4 fw-bold">156</div>
            <div class="small text-uppercase tracking-wider text-muted-custom fw-semibold" style="letter-spacing: 0.1em;">Posts</div>
          </div>
        </div>
      </section>

      <section class="reading-column">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h2 class="font-serif h2 fw-bold">Recent Posts</h2>
          <button class="btn btn-primary-custom d-flex align-items-center gap-2" @click="openModal">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"/>
            </svg>
            Add Post
          </button>
        </div>

        <div class="catalog-chassis py-3">
          <div class="container px-0">
            <div class="row align-items-start">
              <p v-if="!user?.token" class="text-danger">Please log in to view blogs.</p>
              <p v-else-if="blog.loading">Loading blogs...</p>
              <p v-else-if="blog.error" class="text-danger">{{ blog.error }}</p>
              <p v-else-if="!blog.data.length" class="text-muted">No blogs available.</p>
              <ProfileUserView v-else :blogData="blog.data" />
            </div>
          </div>
        </div>

        <div class="text-center mt-5">
          <button class="btn btn-outline-custom px-5">View Archive</button>
        </div>
      </section>
    </main>

    <!-- Modal Backdrop -->
    <Teleport to="body">
      <Transition name="modal">
        <div v-if="showModal" class="modal-backdrop" @click.self="closeModal">
          <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle">

            <!-- Modal Header -->
            <div class="modal-header-custom">
              <h3 id="modalTitle" class="font-serif fw-bold mb-0">New Post</h3>
              <button class="modal-close-btn" @click="closeModal" aria-label="Close">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
                </svg>
              </button>
            </div>

            <!-- Modal Body -->
            <div class="modal-body-custom">
              <div class="mb-4">
                <label for="postTitle" class="field-label">Title</label>
                <input
                  v-model="newPost.title"
                  type="text"
                  id="postTitle"
                  class="field-input font-serif"
                  placeholder="Give your post a title..."
                  autofocus
                />
              </div>

              <div class="mb-4">
                <label for="postInformation" class="field-label">Information</label>
                <input
                  v-model="newPost.information"
                  type="text"
                  id="postInformation"
                  class="field-input font-serif"
                  placeholder="Give your post a Information..."
                  autofocus
                />
              </div>
              
              <div>
                <label for="postContent" class="field-label">Content</label>
                <textarea
                  v-model="newPost.content"
                  id="postContent"
                  rows="7"
                  class="field-input"
                  placeholder="Start writing..."
                ></textarea>
              </div>
            </div>

            <!-- Modal Footer -->
            <div class="modal-footer-custom">
              <button class="btn btn-outline-custom" @click="closeModal" :disabled="isSubmitting">Discard</button>
              <button
                class="btn btn-primary-custom px-4"
                @click="submitPost"
                :disabled="!isEnabled || isSubmitting"
              >
                <span v-if="isSubmitting">Publishing…</span>
                <span v-else>Publish Post</span>
              </button>
            </div>

          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.font-serif { font-family: 'Source Serif 4', serif; }

.reading-column {
  max-width: 720px;
  margin-left: auto;
  margin-right: auto;
}

.profile-image {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background-color: #0d6efd;
  color: white;
  font-size: 2rem;
  font-weight: bold;
  display: inline-flex !important;
  margin: 0 auto;
}

.btn-primary-custom {
  background-color: #000000;
  color: #ffffff;
  border-radius: 50px;
  padding: 10px 32px;
  font-weight: 500;
  border: none;
  transition: opacity 0.2s ease;
}
.btn-primary-custom:hover:not(:disabled) { opacity: 0.8; color: #ffffff; }
.btn-primary-custom:disabled { opacity: 0.45; cursor: not-allowed; }

.btn-outline-custom {
  background-color: transparent;
  color: #191c1e;
  border: 1px solid #76777d;
  border-radius: 50px;
  padding: 10px 32px;
  font-weight: 500;
  transition: background-color 0.2s ease;
}
.btn-outline-custom:hover:not(:disabled) { background-color: #f2f4f6; color: #191c1e; }
.btn-outline-custom:disabled { opacity: 0.45; cursor: not-allowed; }

.stats-divider { width: 1px; height: 32px; background-color: #c6c6cd; }
.text-muted-custom { color: #45464d; }
hr { border-color: #c6c6cd; opacity: 1; }

/* ── Modal ── */
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
  padding: 1rem;
}

.modal-card {
  background: #ffffff;
  border-radius: 16px;
  width: 100%;
  max-width: 580px;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.18);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.modal-header-custom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.75rem 1rem;
  border-bottom: 1px solid #eceef0;
}

.modal-close-btn {
  background: none;
  border: none;
  padding: 4px;
  cursor: pointer;
  color: #76777d;
  border-radius: 6px;
  display: flex;
  align-items: center;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.modal-close-btn:hover { background-color: #f2f4f6; color: #191c1e; }

.modal-body-custom { padding: 1.5rem 1.75rem; }

.modal-footer-custom {
  padding: 1rem 1.75rem 1.5rem;
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  border-top: 1px solid #eceef0;
}

.field-label {
  display: block;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #45464d;
  margin-bottom: 8px;
}

.field-input {
  width: 100%;
  border: 1px solid #d0d2d8;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 15px;
  color: #191c1e;
  background: #fafbfc;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
  resize: vertical;
  outline: none;
  font-family: inherit;
}
.field-input:focus {
  border-color: #000000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.06);
  background: #ffffff;
}
.field-input::placeholder { color: #9ea0a8; }

/* Transition */
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s ease; }
.modal-enter-active .modal-card, .modal-leave-active .modal-card { transition: transform 0.2s ease, opacity 0.2s ease; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
.modal-enter-from .modal-card, .modal-leave-to .modal-card { transform: translateY(16px); opacity: 0; }

@media (max-width: 768px) {
  .profile-image { width: 128px; height: 128px; }
  .modal-card { border-radius: 12px; }
  .modal-header-custom, .modal-body-custom, .modal-footer-custom { padding-left: 1.25rem; padding-right: 1.25rem; }
}
</style>