
<template>
  <main class="w-full flex flex-col md:flex-row text-white min-h-screen md:px-4">
    <TitleBlock />
    <Converter/>
  </main>

</template>

<script setup lang="ts">
import Converter from './components/Converter.vue';
import TitleBlock from './components/TitleBlock.vue';
</script>