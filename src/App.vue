<template>
  <EncabezadoNav />

  <div class="container mt-4">
    <RouterView />
  </div>
</template>

<script setup>
import EncabezadoNav from "./components/EncabezadoNav.vue";
import { RouterView } from "vue-router";
</script>
