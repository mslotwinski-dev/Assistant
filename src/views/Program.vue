<template>
  <div class="container" v-if="course">
    <SemesterTabs :count="course.length" v-model="currentSemester" />
    <ProgramTable
      :semester="semester"
      :semester-id="currentSemester"
      @expand="expand"
      @open="openSubject"
    />

    <SubjectModal
      v-if="isModalOpen && selectedSubject"
      :subject="selectedSubject"
      :department-name="department?.name"
      :major-name="major?.name"
      :level="levelLabel"
      @close="isModalOpen = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from 'vuex'
import { useCurriculum } from '@/composables/useCurriculum'
import SemesterTabs from '@/components/SemesterTabs.vue'
import ProgramTable from '@/components/ProgramTable.vue'
import SubjectModal from '@/components/SubjectModal.vue'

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

interface Major {
  id: string
  name: string
  bsc: Subject[][]
  msc: Subject[][]
}

const route = useRoute()
const store = useStore()
const { departmentsData } = useCurriculum()

const currentSemester = ref(0)
const semester = ref<Subject[]>([])
const isModalOpen = ref(false)
const selectedSubject = ref<Subject | null>(null)

const departmentId = computed(() => route.params.id as string)
const majorId = computed(() => route.params.major as string)
const levelKey = computed(() => route.params.level as 'bsc' | 'msc')

const department = computed(() =>
  departmentsData.value.find((d) => d.id === departmentId.value)
)

const major = computed<Major | undefined>(() =>
  department.value?.majors.find((m: any) => m.id === majorId.value)
)

const levelLabel = computed(() =>
  levelKey.value === 'msc'
    ? 'Studia magisterskie II stopnia'
    : 'Studia inżynierskie I stopnia'
)

const course = computed<Subject[][] | null>(() => {
  return major.value ? major.value[levelKey.value] : null
})

const sortSubjects = (subjects: Subject[]) => {
  return [...subjects].sort((a, b) => a.name.localeCompare(b.name))
}

const setSemester = (index: number) => {
  if (course.value && course.value[index]) {
    const rawData = course.value[index] as Subject[]
    const regular = sortSubjects(rawData.filter((i) => !i.spec))
    const special = rawData.filter((i) => i.spec)
    semester.value = [...regular, ...special]
  }
}

const expand = (index: number, subItems?: Subject[]) => {
  if (!subItems) return
  const item = semester.value[index]
  if (item.expanded) {
    semester.value.splice(index + 1, subItems.length)
  } else {
    semester.value.splice(index + 1, 0, ...sortSubjects(subItems))
  }
  item.expanded = !item.expanded
}

const openSubject = (subject: Subject) => {
  selectedSubject.value = subject
  isModalOpen.value = true
}

onMounted(() => {
  if (course.value) {
    setSemester(0)
  }
})

watch(currentSemester, (newVal) => {
  setSemester(newVal)
})

watch(course, () => {
  if (course.value) {
    currentSemester.value = 0
    setSemester(0)
  }
})
</script>

<style lang="scss" scoped>
.container {
  max-width: 1600px;
  margin: auto;
  margin-top: 100px;
}
</style>
