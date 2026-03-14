<template>
  <div class="course">
    <table>
      <thead>
        <tr class="headers">
          <th class="left title">Nazwa przedmiotu</th>
          <th>ECTS</th>
          <th>W</th>
          <th>C</th>
          <th>L</th>
          <th>Suma</th>
        </tr>
      </thead>
      <tbody>
        <ProgramTableRow
          v-for="(item, idx) in semester"
          :key="`${semesterId}-${idx}`"
          :item="item"
          @expand="$emit('expand', idx, item.select)"
          @open="(subject) => $emit('open', subject)"
        />
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import ProgramTableRow from './ProgramTableRow.vue'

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

defineProps<{
  semester: Subject[]
  semesterId: number
}>()

defineEmits<{
  (e: 'expand', index: number, select?: Subject[]): void
  (e: 'open', subject: Subject): void
}>()
</script>

<style lang="scss" scoped>
.course {
  min-height: 60vh;
  display: flex;
  overflow-x: auto;
  padding-bottom: 20px;
  
  @media (max-width: 768px) {
    min-height: auto;
  }
}

table {
  width: 100%;
  max-width: 1200px;
  margin: auto;
  text-align: center;
  border-radius: 10px;
  font-size: 17px;
  overflow: hidden;
  border-collapse: collapse;
  border: none;
  min-width: 800px;

  @media (max-width: 768px) {
    font-size: 15px;
  }
}

.headers {
  background: $main;
  color: $light;
  font-weight: 600;
  > th {
    padding: 15px 20px;
    width: 60px;
    margin: 0;
    
    @media (max-width: 768px) {
      padding: 10px 15px;
    }
  }

  .title {
    width: auto;
  }
}

.left {
  text-align: left;
}
</style>
