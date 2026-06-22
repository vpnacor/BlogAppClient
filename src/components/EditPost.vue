<script setup>
import { Modal } from "bootstrap";
import { ref, onMounted } from "vue";
import { Notyf } from "notyf";
import api from "../api";

const props = defineProps({
  blogData: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["edit-success", "close"]);

const modalRef = ref(null);
const modalId = `editBlogModal-${props.blogData._id}`;
let modalInstance = null;

const notyf = new Notyf();

const title   = ref(props.blogData.title);
const content = ref(props.blogData.content);
const isLoading = ref(false);

const openModal = () => {
  if (!modalInstance) {
    modalInstance = new Modal(modalRef.value);
  }
  modalInstance.show();
};

const hideModal = () => {
  if (modalInstance) modalInstance.hide();
  emit("close");
};

const updatePost = async () => {
  try {
    isLoading.value = true;

    // 1. Make the API Call
    await api.patch(`/post/updatePost/${props.blogData._id}`, {
      title:   title.value,
      content: content.value,
    });

    notyf.success("Post updated successfully!");

    const updatedBlogPayload = {
      ...props.blogData,
      title: title.value,
      content: content.value,
    };

    emit("update", updatedBlogPayload);
    
    emit("edit-success", updatedBlogPayload); 

    hideModal();
  } catch (e) {
                if (e.response?.status === 400) {
                    const errors = e.response.data?.errors;
                    const msg = Array.isArray(errors) ? errors.join('\n') : "Invalid input.";
                    notyf.error(msg);
                } else if (e.response?.status === 404 || e.response?.status === 401) {
                    notyf.error(e.response.data?.message || "Edit failed.");
                } else {
                    notyf.error("Edit Failed. Please contact administrator.");
                }
            } finally {
    isLoading.value = false;
  }
};

onMounted(() => openModal());
</script>

<template>
  <div>
    <Teleport to="body">
      <div class="modal fade" :id="modalId" tabindex="-1" ref="modalRef">
        <div class="modal-dialog">
          <div class="modal-content edit-post-content">
            <form @submit.prevent="updatePost">
              <div class="modal-header edit-post-header">
                <h5 class="modal-title edit-post-title">Edit Post</h5>
                <button type="button" class="btn-close" @click="hideModal"></button>
              </div>

              <div class="modal-body edit-post-body">
                <div class="mb-3">
                  <label class="form-label edit-post-label">Title</label>
                  <input
                    type="text"
                    class="form-control edit-post-input"
                    v-model="title"
                    required
                  />
                </div>
                <div class="mb-3">
                  <label class="form-label edit-post-label">Content</label>
                  <textarea
                    class="form-control edit-post-textarea"
                    v-model="content"
                    rows="8"
                    required
                  ></textarea>
                </div>
              </div>

              <div class="modal-footer edit-post-footer">
                <button type="button" class="btn edit-post-cancel" @click="hideModal">
                  Cancel
                </button>
                <button type="submit" class="btn edit-post-save" :disabled="isLoading">
                  {{ isLoading ? "Updating..." : "Save Changes" }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style scoped>
.edit-post-content {
  border-radius: 12px;
  border: none;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
}

.edit-post-header {
  border-bottom: 1px solid #eceef0;
  padding: 20px 24px 16px;
}

.edit-post-title {
  font-family: 'Source Serif 4', serif;
  font-weight: 600;
  font-size: 18px;
  color: #1a1a1a;
}

.edit-post-body {
  padding: 20px 24px;
}

.edit-post-label {
  font-size: 13px;
  font-weight: 600;
  color: #45464d;
  margin-bottom: 6px;
}

.edit-post-input,
.edit-post-textarea {
  border: 1px solid #dde0e3;
  border-radius: 8px;
  font-size: 14px;
  color: #1a1a1a;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.edit-post-input:focus,
.edit-post-textarea:focus {
  border-color: #0d6efd;
  box-shadow: 0 0 0 3px rgba(13, 110, 253, 0.1);
  outline: none;
}

.edit-post-footer {
  border-top: 1px solid #eceef0;
  padding: 16px 24px 20px;
  gap: 8px;
}

.edit-post-cancel {
  background: #f5f6f7;
  color: #45464d;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s ease;
}

.edit-post-cancel:hover {
  background: #eceef0;
}

.edit-post-save {
  background: #1a1a1a;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.2s ease, opacity 0.2s ease;
}

.edit-post-save:hover:not(:disabled) {
  background: #333;
}

.edit-post-save:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>