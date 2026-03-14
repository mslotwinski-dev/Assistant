import { ref, watch, onMounted } from 'vue'
import { useStore } from 'vuex'
import axios from 'axios'

export function useCurriculum() {
  const store = useStore()
  const departmentsData = ref<any[]>([])
  const loading = ref(true)

  const loadData = async (yearString: string) => {
    loading.value = true
    try {
      // Extract the end year from "2024/2025" -> "2025"
      const yearMatch = yearString.match(/\/(\d{4})/)
      const year = yearMatch ? yearMatch[1] : '2025'

      // Fetch the JSON file from static/data
      const response = await axios.get(`/static/data/curriculum_${year}.json`)
      departmentsData.value = response.data
    } catch (error) {
      console.error('Failed to load curriculum data:', error)
      // Fallback or handle error
      departmentsData.value = []
    } finally {
      loading.value = false
    }
  }

  watch(
    () => store.state.academicYear,
    (newYear) => {
      loadData(newYear)
    }
  )

  onMounted(() => {
    loadData(store.state.academicYear)
  })

  return {
    departmentsData,
    loading,
  }
}
