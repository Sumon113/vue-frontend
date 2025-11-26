<template>
    <div class="nav">
        <a href="/">Home</a>
        <a href="/add">Add Restaurant</a>
        <a href="/update">Update Restaurant</a>
        <a v-on:click="logout" href="#">Logout</a>
    </div>
</template>
<script>
export default {
    name:"HeaderVue",
    mounted(){
        const user = localStorage.getItem('user-info');
        if(!user){
            this.$router.push({name:'LoginVue'})
        }
    },
    methods:{
        logout(){
            localStorage.clear();
            this.$router.push({name:'LoginVue'})
        }
    }
}
</script>
<style scoped>
.nav{
    background-color: #333;
    overflow: hidden;
}
.nav a{
    float: left;
    color: #f2f2f2;
    text-align: center;
    padding: 16px 14px;
    text-decoration: none;
    font-size: 16px;
    margin-right: 4px;
}
.nav a:hover{
    background-color: #ddd;
    color: #222;
}
</style>