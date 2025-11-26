<template>
    <HeaderVue />
    <slot></slot>
</template>
<script>
import HeaderVue from "./Header.vue";
export default {
    name:"LayoutVue",
    components:{
        HeaderVue
    }
}
</script>
<style scoped>

</style>