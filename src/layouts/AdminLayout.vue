<script setup>
defineOptions({
    name: "AdminLayout",
});
</script>

<template>
    <section class="admin__header">
        <header class="admin__header-title">ADMIN PANEL</header>
    </section>

    <section class="admin">
        <aside class="admin__aside">
            <router-link
                class="admin__link-dash link-style"
                :to="{ name: 'admin.dashboard.index' }"
            >Профиль админа</router-link>
            <router-link
                class="admin__link-users link-style"
                :to="{ name: 'admin.users.index' }"
            >Пользователи</router-link>
        </aside>
        <article class="admin__contents">
            <slot />
        </article>
    </section>
</template>

<style scoped>
.admin {
    display: flex;
    gap: 10px;
}
.admin__header-title {
    padding: 10px;
}
.admin__aside {
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 10px;
    color: white;
    padding: 10px;
    background-color: #334155;
    width: 25%;
    min-height: 100vh;
}
.admin__contents {
    padding: 10px;
    background-color: rgba(0, 255, 128, 0.264);
    width: 75%;
    min-height: 100vh;
}
.link-style {
    color: white;
    padding: 5px 10px;
    text-decoration: none;
    border-radius: 8px;
    border: 1px solid white;
}
</style>
