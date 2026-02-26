<script setup>
defineOptions({
    name: "ClientLayout",
});
</script>

<template>
    <div class="wrapper">
        <section class="client__header">
            <header class="client__header-title">CLIENT PANEL</header>
        </section>

        <div class="links">
            <a class="links__admin" href="/admin/dashboard">АДМИНКА</a>
        </div>

        <section class="client">
            <article class="client__contents">
                <slot />
            </article>
        </section>
    </div>
</template>

<style scoped>
.wrapper {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 50px 20px;
}
.links__admin {
    display: inline-block;
    border: 1px solid green;
    padding: 50px 100px;
    border-radius: 8px;
    transition-duration: 0.2s;
    &:hover {
        background-color: rgba(128, 128, 128, 0.377);
    }
}
.client {
    display: flex;
    gap: 10px;
}
.client__header-title {
    padding: 10px;
}
.client__aside {
    color: white;
    padding: 10px;
    background-color: #334155;
    width: 25%;
    height: 100vh;
}
.client__contents {
    padding: 10px;
    background-color: rgba(128, 128, 128, 0.5);
    width: 75%;
    height: 100vh;
}
</style>
