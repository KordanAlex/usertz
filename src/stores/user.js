import { defineStore } from "pinia";
import axios from "axios";
import { useRoute } from "vue-router";

export const useUsersStore = defineStore("users", {
    state: () => ({
        users: [],
        user: {},
    }),

    getters: {
        userName: (state) => state.user?.name ?? "",
        userAge: (state) => state.user?.age ?? "",
    },

    actions: {
        getUsers(params) {
            axios.get("http://localhost:3000/users").then((res) => {
                this.users = res.data;
            });
        },
        getUser(params) {
            axios
                .get(`http://localhost:3000/users/${useRoute().params.id}`)
                .then((res) => {
                    this.user = res.data;
                });
        },
        addUser() {
            axios.post(`http://localhost:3000/users`, this.user).then((res) => {
                console.log(res);
            });
        },
        async updateUser() {
            try {
                const response = await axios.patch(
                    `http://localhost:3000/users/${this.user.id}`,
                    this.user,
                );
                console.log("Пользователь обновлён:", response.data);
            } catch (error) {
                console.error("Ошибка при обновлении:", error);
            }
        },
        deleteUser(user) {
            axios
                .delete(`http://localhost:3000/users/${user.id}`)
                .then((res) => {
                    this.users = this.users.filter(
                        (userItem) => userItem !== user,
                    );
                });
        },
    },
});
