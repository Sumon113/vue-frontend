<template>
  <img alt="Vue logo" class="logo" src="../assets/resto-logo.jpg" />
  <h1>Sign In</h1>
  <div class="login">
    <input type="email" v-model="email" placeholder="Enter Email" />
    <input type="password" v-model="password" placeholder="Enter Password" />
    <button v-on:click="login">Sign In</button>
    <p><router-link to="/sign-up">Sign Up</router-link></p>
  </div>
</template>
<script>
import axios from 'axios';
export default {
  name: "LoginVue",
  data(){
    return {
        email:'',
        password:''
    }
  },
  methods:{
    async login(){
      let result = await axios.get(`http://localhost:3000/users?email=${this.email}&password=${this.password}`)
      if(result.status == 200 && result.data.length>0){
        localStorage.setItem("user-info", JSON.stringify(result.data[0]));
        this.$router.push({name: "HomeVue"})
      }     
    }
  },
  mounted(){
    const user = localStorage.getItem('user-info');
    if(user){
        this.$router.push({name:'HomeVue'})
    }
  }
};
</script>
<style scoped>
.logo {
  width: 100px;
}
.login input {
  width: 300px;
  height: 40px;
  padding-left: 20px;
  display: block;
  margin-bottom: 30px;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid skyblue;
}
.login button {
  width: 320px;
  height: 40px;
  border: 1px solid skyblue;
  color: #fff;
  background-color: skyblue;
  cursor: pointer;
}
</style>
