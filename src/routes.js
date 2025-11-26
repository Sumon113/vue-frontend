import HomeVue from './components/Home.vue';
import SignUpVue from './components/SignUp.vue';
import LoginVue from './components/Login.vue'
import AddVue from './components/Add.vue'
import UpdateVue from './components/Update.vue'
import {createRouter,createWebHistory} from 'vue-router'

const routes = [
    {
        name:'HomeVue',
        component:HomeVue,
        path:'/'
    },
    {
        name:'SignUpVue',
        component:SignUpVue,
        path:'/sign-up'
    },
    {
        name:'LoginVue',
        component:LoginVue,
        path:'/login'
    },
    {
        name:'AddVue',
        component:AddVue,
        path:'/add'
    },
    {
        name:'UpdateVue',
        component:UpdateVue,
        path:'/update/:id'
    }
];

const router = createRouter({
    history:createWebHistory(),
    routes
});

export default router;
