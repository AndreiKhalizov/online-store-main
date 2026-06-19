<script setup>
import Header from '@/components/Header.vue'
</script>

<template>

  <div class="page-content">
    <router-view />
  </div>
</template>

<style>
.page-content {
  margin: 0 auto;
  background-color: white;
  background-color: var(--color-bg);
  color: var(--color-text);
  min-height: 100vh;
  transition: background-color 0.3s, color 0.3s;
}
</style>