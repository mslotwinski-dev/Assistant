<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <div class="title-area">
          <div class="sub-label">Szczegóły przedmiotu</div>
          <h2>{{ subject.name }}</h2>
        </div>
        <button class="close-btn" @click="$emit('close')">&times;</button>
      </div>

      <div class="modal-body">
        <section class="general-info">
          <div class="grid">
            <div class="field">
              <label>Kierunek studiów</label>
              <span>{{ majorName || 'Fizyka Techniczna' }}</span>
            </div>
            <div class="field">
              <label>Specjalność</label>
              <span>-</span>
            </div>
            <div class="field">
              <label>Jednostka organizacyjna</label>
              <span>{{
                departmentName || 'Wydział Fizyki i Informatyki Stosowanej'
              }}</span>
            </div>
            <div class="field">
              <label>Poziom kształcenia</label>
              <span>{{ level || 'Studia inżynierskie I stopnia' }}</span>
            </div>
            <div class="field">
              <label>Forma studiów</label>
              <span>Stacjonarne</span>
            </div>
            <div class="field">
              <label>Profil studiów</label>
              <span>Ogólnoakademicki</span>
            </div>
            <div class="field">
              <label>Cykl dydaktyczny</label>
              <span>2025/2026</span>
            </div>
            <div class="field">
              <label>Kod przedmiotu</label>
              <span>{{ subject.code || 'JFTCS.Ii1.00041.25' }}</span>
            </div>
            <div class="field">
              <label>Języki wykładowe</label>
              <span>{{ subject.languages || 'polski' }}</span>
            </div>
            <div class="field">
              <label>Obligatoryjność</label>
              <span>{{
                subject.obligatory ? 'Obowiązkowy' : 'Obowiązkowy'
              }}</span>
            </div>
            <div class="field">
              <label>Blok zajęciowy</label>
              <span>{{ subject.block || 'Przedmioty podstawowe' }}</span>
            </div>
            <div class="field">
              <label>Przedmiot powiązany z badaniami naukowymi</label>
              <span>{{ subject.researchRelated ? 'Tak' : 'Nie' }}</span>
            </div>
          </div>

          <div class="staff">
            <div class="field">
              <label>Koordynator przedmiotu</label>
              <span>{{ subject.coordinator || 'Brak danych' }}</span>
            </div>
            <div class="field">
              <label>Prowadzący zajęcia</label>
              <span>{{
                subject.instructors?.join(', ') || 'Brak danych'
              }}</span>
            </div>
          </div>
        </section>

        <section class="program" v-if="subject.program">
          <h3>Program przedmiotu</h3>

          <div v-if="isSplitProgram" class="split-program">
            <div v-if="subject.program.lecture?.length" class="program-part">
              <h4>Wykład</h4>
              <div class="program-list">
                <div
                  v-for="(topic, idx) in subject.program.lecture"
                  :key="idx"
                  class="topic"
                >
                  <div class="topic-title">{{ topic.title }}</div>
                  <div class="topic-content">{{ topic.content }}</div>
                </div>
              </div>
            </div>

            <div v-if="subject.program.exercises?.length" class="program-part">
              <h4>Ćwiczenia</h4>
              <div class="program-list">
                <div
                  v-for="(topic, idx) in subject.program.exercises"
                  :key="idx"
                  class="topic"
                >
                  <div class="topic-title">{{ topic.title }}</div>
                  <div class="topic-content">{{ topic.content }}</div>
                </div>
              </div>
            </div>

            <div v-if="subject.program.laboratory?.length" class="program-part">
              <h4>Laboratorium</h4>
              <div class="program-list">
                <div
                  v-for="(topic, idx) in subject.program.laboratory"
                  :key="idx"
                  class="topic"
                >
                  <div class="topic-title">{{ topic.title }}</div>
                  <div class="topic-content">{{ topic.content }}</div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="program-list">
            <div
              v-for="(topic, idx) in subject.program"
              :key="idx"
              class="topic"
            >
              <div v-if="typeof topic === 'string'" class="topic-title">
                {{ topic }}
              </div>
              <template v-else>
                <div class="topic-title">{{ topic.title }}</div>
                <div class="topic-content">{{ topic.content }}</div>
              </template>
            </div>
          </div>
        </section>

        <section class="assessment" v-if="subject.assessment">
          <h3>Zasady zaliczenia</h3>
          <table>
            <thead>
              <tr>
                <th>Rodzaj zajęć</th>
                <th>Metody zaliczenia</th>
                <th>Warunki zaliczenia przedmiotu</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, idx) in subject.assessment" :key="idx">
                <td>{{ item.type }}</td>
                <td>{{ item.method }}</td>
                <td>{{ item.condition }}</td>
              </tr>
            </tbody>
          </table>

          <div class="details">
            <h4 v-if="subject.passingConditions">
              Warunki i sposób zaliczenia
            </h4>
            <p v-if="subject.passingConditions">
              {{ subject.passingConditions }}
            </p>

            <h4 v-if="subject.calculation">Sposób obliczania oceny końcowej</h4>
            <p v-if="subject.calculation">{{ subject.calculation }}</p>
          </div>
        </section>

         <section class="methods" v-if="subject.methods">
          <h3>Metody i techniki kształcenia</h3>
          <p>{{ subject.methods }}</p>
        </section>

        <section
          class="requirements"
          v-if="subject.requirements || subject.presence"
        >
          <h3>Wymagania i obecność</h3>
          <div class="field" v-if="subject.requirements">
            <label>Wymagania wstępne i dodatkowe</label>
            <p>{{ subject.requirements }}</p>
          </div>
          <div class="field" v-if="subject.presence">
            <label>Zasady udziału w poszczególnych zajęciach</label>
            <p>{{ subject.presence }}</p>
          </div>
        </section>

        <section class="literature" v-if="subject.literature">
          <h3>Literatura</h3>
          <div class="lit-block" v-if="subject.literature.obligatory">
            <label>Obowiązkowa</label>
            <ul>
              <li
                v-for="(book, idx) in subject.literature.obligatory"
                :key="idx"
              >
                {{ book }}
              </li>
            </ul>
          </div>
          <div class="lit-block" v-if="subject.literature.additional">
            <label>Dodatkowa</label>
            <ul>
              <li
                v-for="(book, idx) in subject.literature.additional"
                :key="idx"
              >
                {{ book }}
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Assessment {
  type: string
  method: string
  condition: string
}

interface Literature {
  obligatory?: string[]
  additional?: string[]
}

interface ProgramTopic {
  title: string
  content: string
}

interface SplitProgram {
  lecture?: ProgramTopic[]
  exercises?: ProgramTopic[]
  laboratory?: ProgramTopic[]
}

interface Subject {
  name: string
  W?: number
  C?: number
  L?: number
  code?: string
  languages?: string
  obligatory?: boolean
  block?: string
  researchRelated?: boolean
  coordinator?: string
  instructors?: string[]
  methods?: string
  assessment?: Assessment[]
  passingConditions?: string
  calculation?: string
  requirements?: string
  presence?: string
  literature?: Literature
  program?: Array<string | ProgramTopic> | SplitProgram
}

const props = defineProps<{
  subject: Subject
  departmentName?: string
  majorName?: string
  level?: string
}>()

const isSplitProgram = computed(() => {
  return props.subject.program && !Array.isArray(props.subject.program)
})

defineEmits(['close'])
</script>

<style lang="scss" scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2000;
  backdrop-filter: blur(5px);
  padding: 40px;
  @media (max-width: 768px) {
    padding: 10px;
  }
}

.modal-content {
  background: white;
  border-radius: 16px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  position: relative;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 32px;
  border-bottom: 1px solid #eee;
  background: #fcfcfc;
  border-radius: 16px 16px 0 0;

  @media (max-width: 768px) {
    padding: 16px 20px;
  }

  .title-area {
    .sub-label {
      color: $main;
      font-weight: 600;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 4px;
      @media (max-width: 480px) {
        font-size: 11px;
      }
    }
    h2 {
      margin: 0;
      color: $dark;
      font-size: 26px;
      overflow-wrap: break-word;
      @media (max-width: 768px) {
        font-size: 20px;
      }
    }
  }
}

.close-btn {
  background: #eee;
  border: none;
  font-size: 32px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  color: $dark_gray;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  flex-shrink: 0;
  margin-left: 10px;

  @media (max-width: 768px) {
    width: 36px;
    height: 36px;
    font-size: 24px;
  }

  &:hover {
    background: $rose;
    color: white;
    transform: rotate(90deg);
  }
}

.modal-body {
  padding: 32px;
  overflow-y: auto;
  color: #444;
  line-height: 1.6;
  word-break: break-word;

  @media (max-width: 768px) {
    padding: 20px;
  }

  section {
    margin-bottom: 40px;
    &:last-child {
      margin-bottom: 0;
    }

    h3 {
      font-size: 18px;
      color: $dark;
      border-left: 4px solid $main;
      padding-left: 12px;
      margin-bottom: 20px;
    }

    h4 {
      font-size: 15px;
      color: $dark;
      margin: 20px 0 10px;
    }

    p {
      font-size: 14px;
      margin: 0;
    }
  }
}

.program-part {
  margin-bottom: 24px;
  &:last-child {
    margin-bottom: 0;
  }

  h4 {
    background: #f0f4f8;
    padding: 6px 12px;
    border-radius: 4px;
    margin-bottom: 12px !important;
    font-size: 14px !important;
    color: $main !important;
    font-weight: 700 !important;
    text-transform: uppercase;
  }
}

.program-list {
  display: flex;
  flex-direction: column;
  gap: 15px;

  .topic {
    padding-left: 12px;
    border-left: 2px solid #eee;

    .topic-title {
      font-size: 15px;
      font-weight: 600;
      color: $dark;
      margin-bottom: 4px;
    }

    .topic-content {
      font-size: 13.5px;
      color: $dark_gray;
      line-height: 1.5;
    }
  }
}

.general-info {
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
    margin-bottom: 24px;
    @media (max-width: 480px) {
      grid-template-columns: 1fr;
      gap: 15px;
    }
  }

  .staff {
    display: grid;
    grid-template-columns: 1fr;
    gap: 15px;
    background: #f8f9fa;
    padding: 20px;
    border-radius: 8px;
    @media (max-width: 768px) {
      padding: 15px;
    }
  }
}

.field {
  label {
    display: block;
    font-size: 11px;
    color: $dark_gray;
    text-transform: uppercase;
    font-weight: 700;
    margin-top: 10px;
  }
  span,
  p {
    font-size: 14px;
    color: $dark;
    font-weight: 500;
  }
}

.assessment {
  overflow-x: auto;
  margin-bottom: 20px;
  border-radius: 4px;
  border: 1px solid #ddd;

  table {
    width: 100%;
    min-width: 500px;
    border-collapse: collapse;
    font-size: 14px;
    margin-bottom: 0;

    th,
    td {
      text-align: left;
      padding: 12px;
      border: 1px solid #ddd;
    }

    th {
      background: #f5f5f5;
      color: $dark;
      font-weight: 600;
      white-space: nowrap;
    }

    td {
      border: none;
      border-right: 1px solid #ddd;
      border-bottom: 1px solid #ddd;
    }
  }
}

.literature {
  .lit-block {
    margin-bottom: 20px;

    label {
      font-weight: 600;
      color: $dark;
      font-size: 14px;
      display: block;
      margin-bottom: 8px;
    }

    ul {
      margin: 0;
      padding-left: 20px;
      li {
        font-size: 13px;
        margin-bottom: 6px;
      }
    }
  }
}

/* Scrollbar styling */
.modal-body::-webkit-scrollbar {
  width: 8px;
}
.modal-body::-webkit-scrollbar-track {
  background: #f1f1f1;
}
.modal-body::-webkit-scrollbar-thumb {
  background: $gray;
  border-radius: 10px;
}
.modal-body::-webkit-scrollbar-thumb:hover {
  background: $dark_gray;
}
</style>
