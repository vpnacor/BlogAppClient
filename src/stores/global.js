import { defineStore } from 'pinia';
import { reactive } from 'vue';
import api from '../api.js';


export const useGlobalStore = defineStore('global', () => {


    let user = reactive({
        token: localStorage.getItem('token'),
        email: null,
        username: null
    
    })

   
    async function getUserDetails(token) {


        if (!token) {
            user.token = null;
            user.email = null;
            user.username = null;

            return;
        }


        let { data } = await api.get(`/users/details`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        user.token = token;
        user.email = data.email;
        user.username = data.username;
        
        
    }

    return {
        user,
        getUserDetails
    }

})