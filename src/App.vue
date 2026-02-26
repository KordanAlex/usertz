<script setup>
import { ref } from "vue";
import { RouterView } from "vue-router";
import AdminLayout from "./layouts/AdminLayout.vue";
import { useRoute, useRouter } from "vue-router";
import ClientLayout from "./layouts/ClientLayout.vue";

defineOptions({
    name: "App",
});

const router = useRouter();
const route = useRoute();
const isAdmin = ref(false);

router.isReady().then(() => {
    isAdmin.value = route.name.split(".")[0] === "admin";
});

</script>

<template>
    <div>
        <div>
            <AdminLayout v-if="isAdmin">
                <router-view></router-view>
            </AdminLayout>
            <ClientLayout v-else>
                <router-view></router-view>
            </ClientLayout>
        </div>
    </div>
</template>

<style scoped></style>
