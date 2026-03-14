<template>
  <div class="major">
    <div class="major-name">{{ name }}</div>

    <template v-if="!currentLevel">
      <router-link
        v-if="bscCount > 0"
        :to="`/program/${departmentId}/${id}/bsc`"
      >
        <div class="type">Studia inżynierskie</div>
      </router-link>
      <router-link
        v-if="mscCount > 0"
        :to="`/program/${departmentId}/${id}/msc`"
      >
        <div class="type">Studia magisterskie</div>
      </router-link>
    </template>

    <template v-else-if="currentLevel === 'Inżynierskie'">
      <router-link
        v-if="bscCount > 0"
        :to="`/program/${departmentId}/${id}/bsc`"
      >
        <div class="type">Studia inżynierskie</div>
      </router-link>
    </template>

    <template v-else>
      <router-link
        v-if="mscCount > 0"
        :to="`/program/${departmentId}/${id}/msc`"
      >
        <div class="type">Studia magisterskie</div>
      </router-link>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'

defineProps<{
  id: string
  name: string
  departmentId: string
  bscCount: number
  mscCount: number
}>()

const store = useStore()
const currentLevel = computed(() => store.state.degreeLevel)
</script>

<style lang="scss" scoped>
.major {
  margin-bottom: 20px;

  .major-name {
    font-size: 20px;
    font-weight: 500;
    display: flex;
    align-items: center;

    @media (max-width: 480px) {
      font-size: 17px;
    }

    &:before {
      content: '';
      display: inline-block;
      width: 6px;
      height: 20px;
      background-color: $main;
      margin-right: 15px;
      flex-shrink: 0;

      @media (max-width: 480px) {
        margin-right: 10px;
        width: 4px;
        height: 16px;
      }
    }
  }

  .type {
    color: $dark;
    margin: 10px 0 10px 21px;
    font-size: 16px;
    transition: color 0.3s;
    
    @media (max-width: 480px) {
      font-size: 14px;
      margin-left: 14px;
    }

    &:hover {
      color: $main;
    }
  }
}
</style>
