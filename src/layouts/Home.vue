<template>
  <div class="content">
    <button class="mobile-toggle" @click="isSidebarVisible = !isSidebarVisible">
      {{ isSidebarVisible ? 'Ukryj filtry' : 'Pokaż filtry' }}
    </button>
    <div class="select" :class="{ visible: isSidebarVisible }">
      <label>Rok akademicki</label>
      <div
        v-for="year in academicYears"
        :key="year"
        :class="{ active: currentYear === year }"
        @click="setYear(year)"
      >
        {{ year }}
      </div>

      <label>Stopień studiów</label>
      <div
        v-for="level in degreeLevels"
        :key="level"
        :class="{ active: currentLevel === level }"
        @click="setLevel(level)"
      >
        {{ level }}
      </div>
    </div>
    <div class="container">
      <div class="departments">
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const isSidebarVisible = ref(false)

const academicYears = ['2026/2027', '2025/2026', '2024/2025']
const degreeLevels = ['Inżynierskie', 'Magisterskie']

const currentYear = computed(() => store.state.academicYear)
const currentLevel = computed(() => store.state.degreeLevel)

const setYear = (year: string) => {
  store.commit('SET_ACADEMIC_YEAR', year)
}

const setLevel = (level: string) => {
  store.commit('SET_DEGREE_LEVEL', level)
}
</script>

<style lang="scss" scoped>
.content {
  max-width: 1700px;
  display: flex;
  flex-grow: 1;
  margin: 0 auto;
  position: relative;
  
  @media (max-width: 1024px) {
    flex-direction: column;
  }
}

.mobile-toggle {
  display: none;
  @media (max-width: 1024px) {
    display: block;
    margin: 80px 20px 0;
    padding: 12px;
    background: $main;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba($main, 0.3);
  }
}

.select {
  width: 300px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  gap: 15px;
  justify-content: center;
  align-items: center;
  height: calc(90vh - 60px);
  transition: all 0.3s ease;

  @media (max-width: 1024px) {
    width: 100%;
    height: 0;
    padding: 0;
    overflow: hidden;
    opacity: 0;
    
    &.visible {
      height: auto;
      padding: 20px 10px;
      opacity: 1;
    }
  }

  label {
    font-weight: 500;
    font-size: 18px;
    color: $dark;
    margin-top: 30px;
    
    @media (max-width: 1024px) {
      margin-top: 10px;
    }
  }

  div {
    width: 250px;
    padding: 10px;
    background-color: #f3f3f3;
    border: 2px solid $main;
    border-radius: 5px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s;

    @media (max-width: 480px) {
      width: 100%;
      max-width: 250px;
    }

    &.active,
    &:hover {
      background: $main;
    }
  }
}

.container {
  padding: 20px;
  flex-grow: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 100px;

  @media (max-width: 1024px) {
    margin-top: 20px;
    padding: 10px;
  }
}

.departments {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  max-width: 1300px;
}
</style>
