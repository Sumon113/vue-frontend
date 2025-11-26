<template>
<LayoutVue>
    <h2>Hello {{name}}, Welcome to update {{restaurant.name}} restaurant details</h2>
    <form class="add">
        <input type="text" v-model="restaurant.name" placeholder="Enter Name" name="name" />
        <input type="text" v-model="restaurant.address" placeholder="Enter Address" name="address" />
        <input type="text" v-model="restaurant.contact" placeholder="Enter Contact Number" name="contact" />
        <button type="button" v-on:click="addRestaurant">Update Restaurant</button>
    </form>
</LayoutVue>
</template>
<script>
import axios from 'axios';
import LayoutVue from "./Layout/Layout.vue";
export default {
    name:"UpdateVue",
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
    async mounted() {
        this.name = JSON.parse(localStorage.getItem('user-info')).name;
        const result = await axios.get("http://localhost:3000/restaurant/"+this.$route.params.id);
        console.log(result)
        this.restaurant = result.data
    },
    methods:{
        async addRestaurant(){
            const result = await axios.put("http://localhost:3000/restaurant/"+this.$route.params.id,{
                name:this.restaurant.name,
                address:this.restaurant.address,
                contact:this.restaurant.contact,
            });
            if(result.status == 200){
                this.$router.push({name:"HomeVue"})
            }
        }
    }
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