<template>
<LayoutVue>
    <h2>Hello {{name}}, Welcome to Add Restaurant Page</h2>
    <form class="add">
        <input type="text" v-model="restaurant.name" placeholder="Enter Name" name="name" />
        <input type="text" v-model="restaurant.address" placeholder="Enter Address" name="address" />
        <input type="text" v-model="restaurant.contact" placeholder="Enter Contact Number" name="contact" />
        <button type="button" v-on:click="addRestaurant">Add New Restaurant</button>
    </form>
</LayoutVue>
</template>
<script>
import axios from 'axios';
import LayoutVue from './Layout/Layout.vue'
export default {
    name:"AddVue",
    components:{
        LayoutVue
    },
    data(){
        return {
            name:'',
            restaurant:{
                name:'',
                address:'',
                contact:''
            }
        }
    },
    methods:{
        async addRestaurant(){
            let result = await axios.post("http://localhost:3000/restaurant", {
            name: this.restaurant.name,
            address: this.restaurant.address,
            contact: this.restaurant.contact,
        });
        if (result.status == 201) {
            alert("Restaurant Added Successfully!");
        }
        }
    },
    async mounted() {
        this.name = JSON.parse(localStorage.getItem('user-info')).name;
    },
}
</script>
<style scoped>
.add input {
  width: 300px;
  height: 40px;
  padding-left: 20px;
  display: block;
  margin-bottom: 30px;
  margin-left: auto;
  margin-right: auto;
  border: 1px solid skyblue;
}
.add button {
  width: 320px;
  height: 40px;
  border: 1px solid skyblue;
  color: #fff;
  background-color: skyblue;
  cursor: pointer;
}
</style>