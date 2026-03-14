<template>
  <nav>
    <div class="head">
      <router-link to="/">
        <img src="/static/logo.png" class="logo" alt="Logo" />
      </router-link>
      <div class="gap" />
      <div class="name">
        {{ config.name }}
      </div>
    </div>
    <div class="pages">
      <router-link to="/about">Informacje</router-link>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'

interface Config {
  name?: string
}

const config = ref<Config>({})

const fetchConfig = async () => {
  try {
    const response = await axios.get<Config>('/static/config.json')
    config.value = response.data
    document.title = config.value.name
      ? `Assistant | ${config.value.name}`
      : 'Assistant'
  } catch (error) {
    console.error('Failed to load config:', error)
    document.title = 'Assistant'
  }
}

onMounted(() => {
  fetchConfig()
})
</script>

<style lang="scss" scoped>
nav {
  background-color: $light;
  min-height: 60px;
  height: auto;

  display: flex;
  align-items: center;
  justify-content: space-evenly;
  padding: 10px 20px;

  box-shadow: 0 4px 10px $gray;
  flex-wrap: wrap;
  gap: 10px;

  @media (max-width: 768px) {
    justify-content: space-between;
    padding: 10px;
  }
}

.head {
  display: flex;
  align-items: center;

  a {
    display: flex;
    align-items: center;
  }

  img {
    height: 50px;
    @media (max-width: 480px) {
      height: 40px;
    }
  }

  .name {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: $dark;
    font-weight: bold;
    font-size: 16px;
    @media (max-width: 480px) {
      font-size: 14px;
    }
  }
}

.gap {
  height: 40px;
  width: 1px;
  background-color: $dark_gray;
  margin: 0 15px;
  @media (max-width: 480px) {
    margin: 0 8px;
  }
}

.pages {
  display: flex;
  gap: 20px;
  font-size: 16px;
  @media (max-width: 480px) {
    font-size: 14px;
    gap: 10px;
  }
}
</style>
