<script setup>
import { useUsersStore } from '@/stores/user';
import { onMounted, } from 'vue';



defineOptions({
    name: 'Edit'
})

onMounted(() => {
    userStore.getUser()
})

const userStore = useUsersStore()

</script>

<template>
    <div class="add-panel__wrap">
        <div class="add-panel__wrap-input">
            <input
                v-model="userStore.user.name"
                type="text"
                placeholder="Имя"
                class="input-style"
            />
        </div>
        <div class="add-panel__wrap-input">
            <input
                v-model="userStore.user.age"
                type="text"
                placeholder="Возраст"
                class="input-style"
            />
        </div>
        <div class="add-panel__wrap-link">
            <button
                @click.prevent="userStore.updateUser"
                class="wrap-link__button"
                type="submit"
            >
                Сохранить
            </button>
        </div>
    </div>
</template>

<style scoped>
.add-panel__wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin-bottom: 20px;
}
.add-panel__wrap-input {
    width: 100%;
}
.input-style {
    width: 50%;
    padding: 10px;
    border-radius: 8px;
    border: 1px solid gray;
}
.wrap-link__button {
    background-color: white;
    border: none;
    padding: 5px 10px;
    border-radius: 8px;
    transition-duration: 0.2s;
    &:active {
        scale: 0.9;
    }
}
</style>