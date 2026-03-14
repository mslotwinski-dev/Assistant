<template>
  <div class="semesters" v-if="count > 0">
    <div
      v-for="n in count"
      :key="n"
      :class="{ active: modelValue === n - 1 }"
      @click="$emit('update:modelValue', n - 1)"
    >
      Semestr {{ n }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  count: number
  modelValue: number
}>()

defineEmits<{
  (e: 'update:modelValue', value: number): void
}>()
</script>

<style lang="scss" scoped>
.semesters {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 20px 10px;
  flex-wrap: wrap;

  > div {
    padding: 8px 16px;
    background: $rose;
    color: $light;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    white-space: nowrap;

    @media (max-width: 480px) {
      padding: 6px 12px;
      font-size: 14px;
    }

    &.active {
      box-shadow: 0 0 10px darken($rose, 20%);
      transform: translateY(-2px);
    }

    &:hover:not(.active) {
      background: lighten($rose, 5%);
    }
  }
}
</style>
