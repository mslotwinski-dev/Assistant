<template>
  <div
    class="department"
    :style="{
      backgroundImage: `url('/static/departments/${id}.jpg')`,
    }"
    @click="$emit('click', id)"
  >
    <div class="push" />
    <div class="text">
      {{ name }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  id: string
  name: string
}>()

defineEmits<{
  (e: 'click', id: string): void
}>()
</script>

<style lang="scss" scoped>
.department {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  max-width: 400px;
  height: 250px;
  background-size: cover;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.3s;
  user-select: none;
  cursor: pointer;

  @media (max-width: 480px) {
    height: 180px;
  }

  &:hover {
    transform: scale(1.02);
  }

  .text {
    background: #e3e3e3cc;
    font-size: 19px;
    font-weight: 500;
    padding: 10px;
    
    @media (max-width: 480px) {
      font-size: 16px;
    }
  }
}
</style>
