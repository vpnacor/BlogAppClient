<script setup>
import api from '../api.js';
import {  useGlobalStore } from '../stores/global';
import { watch, ref, onBeforeMount  } from 'vue';
import {useRouter} from 'vue-router';
import { Notyf } from 'notyf'
import 'notyf/notyf.min.css'

const notyf = new Notyf();
const router = useRouter();
const store = useGlobalStore();

const username = ref("");
const email = ref("");
const password = ref("");
const verifyPass = ref("");
const isEnabled = ref(false);

onBeforeMount(()=>{
        if(store.user.token){
            router.push({name: 'Home'})
        }
    })

watch([username, email, password, verifyPass], (currentValue,oldValue) => {

    if (currentValue.every(input  => input !== '' && currentValue[2] ===  currentValue[3])){
        isEnabled.value = true
    } else {
        isEnabled.value = false
    }

});



async function handleSubmit(e){
        e.preventDefault();
        try {
            let res = await api.post(`/users/register`, {
           
                username: username.value,
                email: email.value,
                password: password.value
            })

            if(res.data) {

                notyf.success(res.data.message);


                username.value = "";
                email.value = "";
                password.value = "";
                verifyPass.value = "";

                router.push({path: '/login'})
            } else {
                notyf.error(res.data.message);
            }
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

    }

</script>

<template>
<div class="d-flex justify-content-center align-items-center min-vh-100 bg-light">
  <main class="editorial-card text-center" style="max-width: 380px; width: 100%;">
    <span class="brand-logo serif-font h2">DVlog</span>
    <h1 class="headline serif-font h4 fw-bold mt-2">Join our community.</h1>
    <p class="sub-headline text-muted small">Create an account to start writing.</p>
    
    <form v-on:submit="handleSubmit" action="#" class="text-start" id="registrationForm" >
      <div class="mb-3">
        <label class="form-label small" for="user-name">Username</label>
        <input class="form-control" id="user-name" name="full_name" placeholder="Joan Didion" required type="text"
            v-model="username"
        />
      </div>
      
      <div class="mb-3">
        <label class="form-label small" for="email">Email Address</label>
        <input class="form-control" id="email" name="email" placeholder="email@example.com" required type="email"
            v-model="email"
            />
      </div>
      
      <div class="mb-3">
        <label class="form-label small" for="password">Password</label>
        <div class="position-relative">
          <input class="form-control" id="password" name="password" placeholder="••••••••" required type="password"
            v-model="password"/>
          <button class="password-toggle" type="button"></button>
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label small" for="verifyPass">Verify Password</label>
        <div class="position-relative">
          <input class="form-control" id="verifyPass" name="verifyPass" placeholder="••••••••" required type="password"
            v-model="verifyPass"/>
          <button class="password-toggle" type="button"></button>
        </div>
      </div>

      <button class="btn btn-primary w-100 mb-3" type="submit"
      v-if="isEnabled"
      >Create Account</button>

      <button class="btn btn-primary w-100 mb-3 btn-block register-btn-disabled" type="submit"
        disabled 
        v-else
      >Please Fill Up Form</button>
      
      <p class="text-muted text-center x-small compliance-text" style="font-size: 0.75rem;">
        By joining, you agree to our <a class="link-dark-custom" href="#">Terms</a> & <a class="link-dark-custom" href="#">Privacy Policy</a>.
      </p>
    </form>
    
    <div class="divider my-3">Or</div>
    
    <div>
      <p class="mb-0 text-secondary small">
        Already have an account? <router-link :to="{ name: 'Login' }" class="link-dark-custom fw-bold" href="#">Sign in</router-link>
      </p>
    </div>
  </main>
</div>

</template>

<style scoped>
:root {
            --bs-body-bg: #f7f9fb;
            --bs-body-font-family: 'Inter', sans-serif;
            --bs-primary: #000000;
            --bs-primary-rgb: 0, 0, 0;
        }

        body {
            background-color: var(--bs-body-bg);
            color: #191c1e;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .serif-font {
            font-family: 'Source Serif 4', serif;
        }

        .editorial-card {
            background-color: #ffffff;
            border-radius: 0.25rem;
            box-shadow: 0px 4px 20px rgba(15, 23, 42, 0.05);
            max-width: 440px;
            width: 100%;
            padding: 4rem 3rem;
        }

        .btn-primary {
            background-color: #000000;
            border-color: #000000;
            border-radius: 0.25rem;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            padding: 0.875rem;
        }

        .btn-primary:hover, .btn-primary:focus {
            background-color: #2d3133;
            border-color: #2d3133;
        }

        .form-control {
            border-radius: 0.25rem;
            padding: 0.75rem 1rem;
            border-color: #c6c6cd;
            font-size: 1rem;
        }

        .form-control:focus {
            border-color: #000000;
            box-shadow: 0 0 0 1px #000000;
        }

        .form-label {
            font-size: 0.875rem;
            font-weight: 500;
            color: #45464d;
            margin-bottom: 0.5rem;
        }

        .brand-logo {
            font-weight: 700;
            letter-spacing: -0.01em;
            color: #000000;
            margin-bottom: 1.5rem;
            display: block;
        }

        .headline {
            color: #000000;
            margin-bottom: 1rem;
            line-height: 1.2;
        }

        .sub-headline {
            color: #45464d;
            margin-bottom: 2.5rem;
            font-size: 1rem;
        }

        .password-toggle {
            position: absolute;
            right: 12px;
            top: 50%;
            transform: translateY(-50%);
            background: none;
            border: none;
            color: #45464d;
            display: flex;
            align-items: center;
        }

        .divider {
            display: flex;
            align-items: center;
            text-align: center;
            margin: 2rem 0;
            color: #76777d;
            font-size: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }

        .divider::before, .divider::after {
            content: '';
            flex: 1;
            border-bottom: 1px solid #c6c6cd;
        }

        .divider:not(:empty)::before { margin-right: 1rem; }
        .divider:not(:empty)::after { margin-left: 1rem; }

        .form-check-input:checked {
            background-color: #000000;
            border-color: #000000;
        }

        .link-dark-custom {
            color: #000000;
            text-decoration: none;
            border-bottom: 1px solid transparent;
            transition: border-color 0.2s;
        }

        .link-dark-custom:hover {
            border-bottom-color: #000000;
        }
</style>
