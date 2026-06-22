<script setup>
import { useGlobalStore } from '../stores/global';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const store = useGlobalStore();
const { user } = storeToRefs(store);
const isAdmin = computed(() => user.value.email === 'admin@mail.com');
const isLoggedIn = computed(() => !!user.value.token);
</script>

<template>
  <nav class="navbar navbar-expand-md sticky-top">
    <div class="container">
      <a class="navbar-brand custom-brand" href="#">{DVlog}</a>
      <button class="navbar-toggler border-0" data-bs-target="#navbarNav" data-bs-toggle="collapse" type="button">
        <span class="material-symbols-outlined">menu</span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">

        <!-- Admin-->
        <template v-if="isLoggedIn && isAdmin">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <router-link :to="{ name: 'Home' }" class="nav-link">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: 'Blog' }" class="nav-link">All Posts</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: 'Profile' }" class="nav-link">Profile</router-link>
            </li>
          </ul>
          <div class="d-flex">
            <router-link class="btn btn-primary" :to="{ name: 'Logout' }">Logout</router-link>
          </div>
        </template>

        <!--User-->
        <template v-else-if="isLoggedIn">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <router-link :to="{ name: 'Home' }" class="nav-link">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: 'Blog' }" class="nav-link">Blogs</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: 'Profile' }" class="nav-link">Profile</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: '' }" class="nav-link">Explore</router-link>
            </li>
          </ul>
          <div class="d-flex">
            <router-link class="btn btn-dark" :to="{ name: 'Logout' }">Logout</router-link>
          </div>
        </template>

        <!--Guest-->
        <template v-else>
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <router-link :to="{ name: 'Home' }" class="nav-link">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: 'Blog' }" class="nav-link">Blog</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: '' }" class="nav-link">Explore</router-link>
            </li>
            <li class="nav-item">
              <router-link :to="{ name: 'Register' }" class="nav-link">Become a Member</router-link>
            </li>
          </ul>
          <div class="d-flex">
            <router-link class="btn btn-dark" :to="{ name: 'Login' }">Login</router-link>
          </div>
        </template>

      </div>
    </div>
  </nav>
</template>

<style scoped>
   .navbar {
            background-color: rgba(248, 249, 255, 0.8) !important;
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--outline-variant);
            height: 64px;
        }

        .navbar-brand img {
            width: 32px;
            height: 32px;
        }

        .nav-link {
            font-size: 14px;
            font-weight: 500;
            color: var(--on-surface-variant) !important;
            transition: color 0.2s;
        }

        .nav-link:hover {
            color: var(--primary-color) !important;
        }

        .btn-signup {
            background-color: var(--primary-color);
            color: white;
            padding: 8px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 500;
            border: none;
            transition: background-color 0.2s;
        }

        .btn-signup:hover {
            background-color: var(--secondary-color);
            color: white;
        }
        
        </style>