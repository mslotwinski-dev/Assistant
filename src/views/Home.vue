<template>
  <Layout>
    <DepartmentCard
      v-for="department in filteredDepartments"
      :key="department.id"
      :id="department.id"
      :name="department.name"
      @click="pick"
    />
  </Layout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import Layout from '@/layouts/Home.vue'
import DepartmentCard from '@/components/DepartmentCard.vue'
import { useCurriculum } from '@/composables/useCurriculum'

const router = useRouter()
const store = useStore()
const { departmentsData } = useCurriculum()

const filteredDepartments = computed(() => {
  const level = store.state.degreeLevel
  if (!level) return departmentsData.value

  const levelKey = level === 'Inżynierskie' ? 'bsc' : 'msc'
  return departmentsData.value.filter((d) =>
    d.majors.some((m) => m[levelKey].length > 0)
  )
})

const pick = (id: string) => {
  router.push(`/department/${id}`)
}
</script>

<style lang="scss">
// Global styles or layout-specific styles if any
</style>
