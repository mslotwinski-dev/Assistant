import { createStore } from 'vuex'

export default createStore({
  state: {
    academicYear: '2026/2027',
    degreeLevel: 'Inżynierskie' as string | null,
  },
  getters: {
    academicYear: (state) => state.academicYear,
    degreeLevel: (state) => state.degreeLevel,
  },
  mutations: {
    SET_ACADEMIC_YEAR(state, year: string) {
      state.academicYear = year
    },
    SET_DEGREE_LEVEL(state, level: string | null) {
      if (state.degreeLevel === level) {
        state.degreeLevel = null
      } else {
        state.degreeLevel = level
      }
    },
  },
  actions: {},
  modules: {},
})
