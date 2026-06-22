
<script>


  import {useGlobalStore} from './stores/global';
  import { onBeforeMount } from 'vue';
  import Navbar from './components/Navbar.vue';
  import Footer from './components/Footer.vue';

  export default {

    components: {   
      Navbar,
      Footer
    },
    setup(){
      const {getUserDetails} = useGlobalStore();

      onBeforeMount(() => getUserDetails(localStorage.getItem('token')));
    }
  }

</script>


<template class="template" >

  <Navbar />
  <router-view />
  <Footer />


</template>

<style scoped>

</style>