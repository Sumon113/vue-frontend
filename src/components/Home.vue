<template>
<LayoutVue>
    <h2>Welcome {{name}}, to the Home Page</h2>
    <table border="2" align="center">
        <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Address</th>
            <th>Contact</th>
            <th>Actions</th>
        </tr>
        <tr v-for="items in restaurant" :key="items.id">
            <td>{{items.id}}</td>
            <td>{{items.name}}</td>
            <td>{{items.address}}</td>
            <td>{{items.contact}}</td>
            <td><router-link :to="'/update/'+items.id">Update</router-link>&nbsp;<button v-on:click="deleteItem(items.id)">Delete</button></td>
        </tr>
    </table>
</LayoutVue>
</template>
<script>
import axios from 'axios'
import LayoutVue from './Layout/Layout.vue'
export default {
    name:"HomeVue",
    components:{
        LayoutVue
    },
    data(){
        return {
            name:'',
            restaurant:[]
        }
    },
    methods:{
        async deleteItem(id){
            
            const result = await axios.delete("http://localhost:3000/restaurant/"+id);
            console.log(result)
            if(result.status == 200){
                alert("Restaurant Deleted")
                this.resloaded();
            }
        },
        async resloaded(){
            this.name = JSON.parse(localStorage.getItem('user-info')).name;
            let result = await axios.get("http://localhost:3000/restaurant");
            this.restaurant = result.data;
        }
    },
    mounted() {
        this.resloaded();
    },
}
</script>
<style scoped>
    td, th{
        height: 40px;
        width: 160px;
    }
    button {
        background-color: brown;
        padding: 4px;
        color: beige;
        cursor: pointer;
    }
</style>