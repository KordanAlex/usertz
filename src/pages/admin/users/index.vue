<script setup>
import { useUsersStore } from "@/stores/user";
import { onMounted, } from "vue";

defineOptions({
    name: "Index",
});

onMounted(() => {
    userStore.getUsers();
});

const userStore = useUsersStore();

</script>

<template>
    <div class="users">
        <h1 class="users__title">Список пользователей</h1>
        <div class="users__add-panel">
            <router-link
                :to="{ name: 'admin.users.create' }"
                class="add-panel__link"
                >Добавить пользователя</router-link
            >
        </div>
        <div class="users__wrapper">
            <table class="users__table">
                <thead class="table__head">
                    <tr class="table__head-item">
                        <th class="body-item__id item-style">ID</th>
                        <th class="body-item__name item-style">NAME</th>
                        <th class="body-item__age item-style">AGE</th>
                        <th class="body-item__actions item-style">ACTIONS</th>
                    </tr>
                </thead>
                <tbody class="table__body">
                    <tr v-for="user in userStore.users" class="table__body-item">
                        <td class="body-item__id item-style">
                            {{ user.id }}
                        </td>
                        <td class="body-item__name item-style">
                            <router-link
                                :to="{
                                    name: 'admin.users.show',
                                    params: { id: user.id },
                                }"
                                >{{ user.name }}</router-link
                            >
                        </td>
                        <td class="body-item__age item-style">
                            {{ user.age }}
                        </td>
                        <td class="body-item__actions item-style">
                            <router-link
                                :to="{
                                    name: 'admin.users.edit',
                                    params: { id: user.id },
                                }"
                                class="actions__change-link"
                                >Изменить</router-link
                            >
                            <button
                                @click="userStore.deleteUser(user)"
                                class="actions__delete-button actions-btn-style"
                            >
                                Удалить
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<style scoped>
.users {
    margin: 50px 70px;
}
.users__title {
    margin-bottom: 20px;
    text-align: center;
}
.users__wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    border: 1px solid skyblue;
    padding: 10px;
    background-color: white;
    border-radius: 8px;
}
.users__table {
    border-collapse: collapse;
    width: 100%;
}

.item-style {
    text-align: start;
    padding: 10px 15px;
}

.table__body-item {
    border: 1px solid rgb(185, 185, 185);
}

.add-panel__link {
    background-color: white;
    border-radius: 8px;
    border: 1px solid gray;
    padding: 5px;
    transition-duration: 0.2s;
    &:active {
        scale: 0.9;
    }
}
.users__add-panel {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 15px;
}
.body-item__actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
}
.actions-btn-style {
    padding: 5px 10px;
    background-color: rgba(128, 128, 128, 0.183);
    border-radius: 8px;
    border: none;
    min-width: 50%;
    cursor: pointer;
}
.actions__change-link {
    padding: 5px 10px;
    background-color: rgba(128, 128, 128, 0.183);
    border-radius: 8px;
    width: 50%;
    text-align: center;
    cursor: pointer;
}
</style>
