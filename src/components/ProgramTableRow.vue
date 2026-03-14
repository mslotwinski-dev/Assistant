<template>
  <tr :class="{ spec: item.spec }" @click="handleClick">
    <td class="left">
      {{ item.name }}
      <template v-if="hasSelect">
        <ic v-if="!item.expanded && !item.spec" icon="angles-down" />
        <ic v-if="item.expanded && !item.spec" icon="angles-up" />
      </template>
    </td>
    <td>{{ item.ects ?? '' }}</td>
    <td>{{ getHours('W') }}</td>
    <td>{{ getHours('C') }}</td>
    <td>{{ getHours('L') }}</td>
    <td class="sum">
      {{ sum }}
      <template v-if="hasSelect && item.spec">
        <ic v-if="!item.expanded" icon="angles-down" />
        <ic v-if="item.expanded" icon="angles-up" />
      </template>
    </td>
  </tr>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Subject {
  name: string
  ects?: number
  W?: number
  C?: number
  L?: number
  Hidden?: number
  spec?: boolean
  select?: Subject[]
  expanded?: boolean
}

const props = defineProps<{
  item: Subject
}>()

const emit = defineEmits<{
  (e: 'expand'): void
  (e: 'open', item: Subject): void
}>()

const hasSelect = computed(
  () => props.item.select && props.item.select.length > 0
)

const getHours = (type: 'W' | 'C' | 'L') => {
  if (props.item[type] !== undefined) return props.item[type]
  if (props.item.spec && props.item.select) {
    return props.item.select.reduce((acc, curr) => acc + (curr[type] ?? 0), 0)
  }
  return 0
}

const sum = computed(() => {
  if (props.item.spec) return ''
  return (
    (props.item.W ?? 0) +
    (props.item.C ?? 0) +
    (props.item.L ?? 0) +
    (props.item.Hidden ?? 0)
  )
})

const handleClick = () => {
  if (hasSelect.value) {
    emit('expand')
  } else {
    emit('open', props.item)
  }
}
</script>

<style lang="scss" scoped>
td {
  padding: 15px 30px;
  
  @media (max-width: 768px) {
    padding: 10px 15px;
  }
  
  @media (max-width: 480px) {
    padding: 8px 10px;
  }
}

tr {
  background: $light;
  cursor: pointer;

  &:nth-child(even) {
    background: #f3f3f3;
  }
}

.spec {
  color: $light;
  background: $main !important;
  .sum {
    border-left: none;
  }
}

.left {
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.sum {
  border-left: 2px solid $gray;
}
</style>
