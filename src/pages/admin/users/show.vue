<script setup>
import { useUsersStore } from "@/stores/user";
import { onMounted, } from "vue";


defineOptions({
    name: "Show",
});

onMounted(() => {
    userStore.getUser();
});

const userStore = useUsersStore()

</script>

<template>
    <div class="users">
        <h1 class="user__title">Полная информация пользователя</h1>
        <div class="user__wrapper">
            <div class="user__name">Имя: {{ userStore.userName }}</div>
            <div class="user__age">Возраст: {{ userStore.userAge }}</div>
        </div>
    </div>
</template>

<style scoped>
.user {
    margin: 50px 70px;
}
.user__wrapper {
    display: flex;
    flex-direction: column;
    gap: 20px;
    border: 1px solid skyblue;
    padding: 10px;
    background-color: white;
    border-radius: 8px;
}
.user__title {
    padding: 10px;
}
</style>
