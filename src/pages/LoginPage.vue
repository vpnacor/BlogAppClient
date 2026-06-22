<script setup>
    import {  useGlobalStore } from '../stores/global';
    import { watch, ref, onBeforeMount } from 'vue';
    import {useRouter} from 'vue-router';
    import { Notyf } from 'notyf'
    import 'notyf/notyf.min.css'
    import api from '../api.js';
   



    const notyf = new Notyf();

    const store = useGlobalStore();
    const getUserDetails = store.getUserDetails;

    const router = useRouter();


    const email = ref("");
    const password = ref("");
    const isEnabled = ref(false);

    onBeforeMount(()=>{
            if(store.user.token){
                router.push({name: 'Home'})
            }
        })


    watch([email,password], (currentValue,oldValue) => {

        if (currentValue.every(input  => input !== '')){
            isEnabled.value = true
        } else {
            isEnabled.value = false
        }

    });


    async function handleSubmit(e){
            e.preventDefault();
            try {
                let res = await api.post(`/users/login`, {
            
                    email: email.value,
                    password: password.value
                })

                if(res.data) {

                    notyf.success("Login Successful");

                
                    localStorage.setItem("token", res.data.access);

                    
                    getUserDetails(res.data.access);

                    email.value = "";
                    password.value = "";

                    router.push({path: '/'})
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
        <!-- Main Content -->
        <main class="container py-5">
        <div class="card editorial-card mx-auto">
        <div class="card-body p-0">
        <!-- Heading Section -->
        <div class="text-center mb-4">
        <h1 class="h3 mb-2">Welcome back</h1>
        <p class="text-muted mb-4">Sign in to your account to continue writing.</p>
        </div>
        <!-- Login Form -->
        <form v-on:submit="handleSubmit" class="login-form">
        <!-- Email Field -->
        <div class="mb-3">
        <label class="form-label" for="email">Email address</label>
        <input class="form-control" id="email" name="email" placeholder="name@example.com" required="" type="email"
            v-model="email"
        >
        </div>



        <!-- Password Field -->
        <div class="mb-3">
        <label class="form-label" for="password">Password</label>
        <input class="form-control" id="password" name="password" placeholder="••••••••" required="" type="password"
            v-model="password"
        >
        </div>




        <!-- Options -->
        <div class="d-flex justify-content-between align-items-center mt-3 mb-4">
        <div class="form-check">
        <input class="form-check-input" id="rememberMe" type="checkbox">
        <label class="form-check-label" for="rememberMe">
                                        Remember me
                                    </label>
        </div>
        <a class="forgot-password" href="#">Forgot password?</a>
        </div>
        <!-- Primary Action -->
        <div class="d-grid">
        <button 
        type="submit" 
        class="btn btn-primary btn-block login-btn" 
        v-if="isEnabled">Sign In
        </button>

        <button 
        type="submit" 
        class="btn btn-secondary btn-block login-btn-disabled"  
        disabled 
        v-else>Sign In</button>
        </div>
        </form>
        <!-- Secondary Action -->
        <div class="signup-section">
        <p class="mb-0">
                                Don't have an account? 
                                <router-link :to="{ name: 'Register' }" class="signup-link" href="#">Sign up</router-link>
        </p>
        </div>
        </div>
        </div>
        </main>

</template>

<style scoped>
 :root {
            --bs-body-bg: #f7f9fb;
            --bs-primary: #000000;
            --bs-secondary: #515f74;
            --bs-font-sans-serif: 'Inter', sans-serif;
            --bs-font-serif: 'Source Serif 4', serif;
        }

        body {
            font-family: var(--bs-font-sans-serif);
            color: #191c1e;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
        }

        h1, .navbar-brand, .footer-brand {
            font-family: var(--bs-font-serif);
            font-weight: 700;
        }

        .navbar {
            background-color: #f7f9fb;
            border-bottom: 1px solid #e0e3e5;
        }

        .navbar-brand {
            font-size: 1.5rem;
            color: #000000 !important;
        }

        .nav-link {
            font-size: 0.875rem;
            font-weight: 500;
            color: #515f74 !important;
        }

        .nav-link:hover {
            color: #000000 !important;
        }

        .nav-link.active-link {
            color: #000000 !important;
            border-bottom: 2px solid #000000;
            padding-bottom: 0.25rem;
        }

        .editorial-card {
            max-width: 440px;
            width: 100%;
            border: none;
            border-radius: 0.5rem;
            box-shadow: 0px 4px 20px rgba(15, 23, 42, 0.05);
            padding: 3rem;
        }

        .form-label {
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #45464d;
        }

        .form-control {
            padding: 0.75rem 1rem;
            border-radius: 0.5rem;
            border: 1px solid #c6c6cd;
            background-color: #ffffff;
        }

        .form-control:focus {
            border-color: #000000;
            box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05);
        }

        .btn-primary {
            background-color: #000000;
            border-color: #000000;
            padding: 1rem;
            font-weight: 600;
            font-size: 0.875rem;
            border-radius: 0.5rem;
        }

        .btn-primary:hover {
            background-color: #2d3133;
            border-color: #2d3133;
        }

        .form-check-label {
            font-size: 0.875rem;
            color: #45464d;
        }

        .forgot-password {
            font-size: 0.875rem;
            text-decoration: none;
            color: #515f74;
        }

        .forgot-password:hover {
            color: #000000;
        }

        .signup-section {
            border-top: 1px solid #eceef0;
            padding-top: 2rem;
            margin-top: 2rem;
            text-align: center;
            font-size: 1rem;
            color: #45464d;
        }

        .signup-link {
            color: #000000;
            font-weight: 700;
            text-decoration: none;
        }

        .signup-link:hover {
            text-decoration: underline;
        }

        footer {
            background-color: #f7f9fb;
            border-top: 1px solid #e0e3e5;
            padding: 2rem 0;
        }

        .footer-brand {
            font-size: 1.5rem;
            color: #000000;
            text-decoration: none;
        }

        .footer-link {
            font-size: 0.75rem;
            color: #45464d;
            text-decoration: none;
            margin: 0 0.5rem;
        }

        .footer-link:hover {
            text-decoration: underline;
        }

        .copyright {
            font-size: 0.75rem;
            color: #45464d;
            opacity: 0.7;
        }

        main {
            flex-grow: 1;
            display: flex;
            align-items: center;
            justify-content: center;
        }

</style>