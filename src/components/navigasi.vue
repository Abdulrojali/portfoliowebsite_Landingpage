<template>
    <header class="header">
      <h1 class="logo">{{heading}}</h1>
      <nav>
        <a v-for="(data,index) in navigasiTeks" :href="`#${data}`">{{data}}</a>
      </nav>
    </header>
</template>

<script setup>
defineProps({
    heading:{type:String},
    navigasiTeks:{type:Array}
})
</script>
<style scoped>
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: rgba(15, 23, 42, 0.8);
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(10px);
}

.logo {
  color: #38bdf8;
  font-size: 1.5rem;
  font-weight: bold;
}

nav a {
  margin-left: 1rem;
  text-decoration: none;
  color: #e2e8f0;
  transition: color 0.3s;
}

nav a:hover {
  color: #38bdf8;
}

</style>

