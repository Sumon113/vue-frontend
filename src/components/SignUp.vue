<template>
  <img alt="Vue logo" class="logo" src="../assets/resto-logo.jpg" />
  <h1>Sign Up</h1>
  <div class="register">
    <input type="text" v-model="name" placeholder="Enter Name" />
    <input type="email" v-model="email" placeholder="Enter Email" />
    <input type="password" v-model="password" placeholder="Enter Password" />
    <button v-on:click="signUp">Sign Up</button>
    <p><router-link to="/login">Sign In</router-link></p>
  </div>
</template>
<script>
import axios from "axios";
export default {
  name: "SignUpVue",
  data() {
    return {
      name: "",
      email: "",
      password: "",
    };
  },
  methods: {
    async signUp() {
      let result = await axios.post("http://localhost:3000/users", {
        name: this.name,
        email: this.email,
        password: this.password,
      });
      if (result.status == 201) {
        alert("Signup Done");
        localStorage.setItem("user-info", JSON.stringify(result));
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
.register input {
  width: 300px;
  height: 40px;
  padding-left: 20px;
  display: block;
  margin-bottom: 30px;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid skyblue;
}
.register button {
  width: 320px;
  height: 40px;
  border: 1px solid skyblue;
  color: #fff;
  background-color: skyblue;
  cursor: pointer;
}
</style>
