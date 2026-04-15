import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Home from '../views/Home.vue'
import Rides from '../views/Rides.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/home' },
    { path: '/home', name: 'home', component: Home },
    { path: '/rides', name: 'rides', component: Rides },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { 
      path: '/manager',
      name: 'manager',
      component: () => import('../views/Manager.vue')
    },
     {
      path: '/vehicle-distribution',
      name: 'vehicleDistribution',
      component: () => import('../views/VehicleDistribution.vue')
    },
    //   {
    //   path: '/mileage-statistics',
    //   name: 'mileageStatistics',
    //   component: () => import('../views/MileageStatistics.vue')
    // },
    {
      path: '/carbon-emission-analysis',
      name: 'carbonEmissionAnalysis',
      component: () => import('../views/CarbonEmissionAnalysis.vue')
    },
    {
      path: '/user-behavior-analysis',
      name: 'userBehaviorAnalysis',
      component: () => import('../views/UserBehaviorAnalysis.vue')
    }
  ]
})

export default router
