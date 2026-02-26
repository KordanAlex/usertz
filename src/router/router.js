import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),

    routes: [
        {
            path: '/admin/dashboard',
            component: () => import('@/pages/admin/dashboard/index.vue'),
            name: 'admin.dashboard.index',
        },
        {
            path: '/admin/users',
            component: () => import('@/pages/admin/users/index.vue'),
            name: 'admin.users.index',
        },
        {
            path: '/admin/users/create',
            component: () => import('@/pages/admin/users/create.vue'),
            name: 'admin.users.create',
        },
        {
            path: '/admin/users/:id',
            component: () => import('@/pages/admin/users/show.vue'),
            name: 'admin.users.show',
        },
        {
            path: '/admin/users/:id/edit',
            component: () => import('@/pages/admin/users/edit.vue'),
            name: 'admin.users.edit',
        },
        {
            path: '/dashboard',
            component: () => import('@/pages/dashboard/index.vue'),
            name: 'dashboard.index',
        },
        {
            path: '/users',
            component: () => import('@/pages/users/index.vue'),
            name: 'users.index',
        }
    ]
})


export default router