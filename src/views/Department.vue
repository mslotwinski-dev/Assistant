<template>
  <Layout v-if="department">
    <div class="name">{{ department.name }}</div>
    <div class="description">{{ department.description }}</div>

    <MajorItem
      v-for="major in filteredMajors"
      :key="major.id"
      :id="major.id"
      :name="major.name"
      :department-id="department.id"
      :bsc-count="major.bsc.length"
      :msc-count="major.msc.length"
    />
  </Layout>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import Layout from '@/layouts/Department.vue'
import MajorItem from '@/components/MajorItem.vue'
import { useCurriculum } from '@/composables/useCurriculum'

const route = useRoute()
const store = useStore()
const { departmentsData } = useCurriculum()

const departmentId = computed(() => route.params.id as string)
const department = computed(() =>
  departmentsData.value.find((d) => d.id === departmentId.value)
)

interface Major {
  id: string
  name: string
  bsc: any[]
  msc: any[]
}

const filteredMajors = computed(() => {
  if (!department.value) return []
  const level = store.state.degreeLevel
  if (!level) return department.value.majors as Major[]

  const levelKey = level === 'Inżynierskie' ? 'bsc' : 'msc'
  return (department.value.majors as Major[]).filter(
    (m) => m[levelKey].length > 0
  )
})
</script>

<style lang="scss" scoped>
.name {
  font-size: 32px;
  font-weight: 500;
  margin-bottom: 10px;
}

.description {
  font-size: 16px;
  margin-bottom: 30px;
  color: $dark_gray;
}
</style>
