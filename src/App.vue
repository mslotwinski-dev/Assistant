<template>
  <Navbar />
  <router-view />
</template>

<script setup lang="ts">
import Navbar from '@/components/Navbar.vue'
</script>

<style lang="scss">
body {
  padding: 0px !important;
  margin: 0px !important;
  overflow-x: hidden;
  min-height: 100vh;
}
</style>
