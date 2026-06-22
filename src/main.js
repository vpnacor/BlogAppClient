import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import 'bootstrap-icons/font/bootstrap-icons.min.css'; 





import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia'
import {createRouter, createWebHistory} from 'vue-router';
import 'notyf/notyf.min.css'; 


import LoginPage from './pages/LoginPage.vue';
import LogoutPage from './pages/LogoutPage.vue';
import HomePage from './pages/HomePage.vue';
import RegisterPage from './pages/RegisterPage.vue';
import BlogPage from './pages/BlogPage.vue';
import ViewBlog from './pages/ViewBlog.vue'
import ProfilePage from './pages/ProfilePage.vue';




const router = createRouter({

	history: createWebHistory(),
	routes: [
		{
			path: '/',
			name: 'Home',
			component: HomePage
		},
		{
			path: '/login',
			name: 'Login',
			component: LoginPage
		},
		{
			path: '/register',
			name: 'Register',
			component: RegisterPage
		},	
		{
			path: '/posts',
			name: 'Blog',
			component: BlogPage
		},	
		{
			path: '/profile',
			name: 'Profile',
			component: ProfilePage
		},	
		{
            path: '/post/getSinglePost/:id',   
            name: 'View Blog', 
            component: ViewBlog
        },	
		{
			path: '/logout',
			name: 'Logout',
			component: LogoutPage
		}
	]
})



const app = createApp(App);
app.use(createPinia())
app.use(router);
app.mount('#app');