# Assistant - Academic Program Management & Browsing System

"Assistant" is a modern web application designed for interactive browsing of study programs (syllabuses) and departmental structures. The application allows students and faculty members to quickly access detailed information about subjects, ECTS credits, requirements, and literature across various academic years.

## 🚀 Key Features

- **Academic Year Selection**: Browse curricula for different years (e.g., 2024/2025, 2025/2026).
- **Departmental Structure**: Dynamic navigation through university departments with descriptions and dedicated imagery.
- **Major Catalog**: Divided into Undergraduate (BSc/BEng) and Graduate (MSc) programs.
- **Interactive Study Program**: Display a grid of subjects divided by semesters.
- **Detailed Subject Cards**: Full access to subject specifications (Lecture/Tutorial/Lab hours, learning outcomes, grading systems, literature).
- **Search & Filtering**: Quick access to majors and subjects.

## 🛠 Tech Stack

The application is built using modern web standards:

- **Framework**: [Vue.js 3](https://vuejs.org/) (Composition API)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict data modeling)
- **State Management**: [Vuex](https://vuex.vuejs.org/) (Global academic year management)
- **Styling**: [SASS/SCSS](https://sass-lang.com/) (Modular styles, variables, responsiveness)
- **Icons**: [FontAwesome](https://fontawesome.com/)
- **Communication**: [Axios](https://axios-http.com/) (Fetching static JSON databases)

## 📁 Project Structure

- `src/` - Main application source
    - `assets/` - Static assets, global SCSS styles.
    - `components/` - Reusable UI components (e.g., `Navbar`, `SubjectModal`, `ProgramTable`).
    - `composables/` - Business logic (e.g., `useCurriculum` for data handling).
    - `layouts/` - Page layout templates.
    - `router/` - Application route configuration.
    - `store/` - Global application state (Vuex).
    - `views/` - Main application screens (`Home`, `Department`, `Program`).
- `public/static/` - Static database
    - `data/` - JSON files with study programs (format: `curriculum_YYYY.json`).
    - `departments/` - Department photo gallery.
    - `config.json` - Global application configuration.

## 📊 Data Specification (JSON)

Study programs are stored in JSON files. Each department contains a list of `majors`, which are further divided into levels (`bsc`, `msc`). These levels contain arrays of semesters with a list of subjects.

**Subject Schema Example:**
```json
{
  "name": "Subject Name",
  "W": 30, "C": 15, "L": 15,
  "ects": 4,
  "coordinator": "Name Surname",
  "assessment": [ ... ],
  "program": {
    "lecture": [ ... ],
    "exercises": [ ... ]
  }
}
```

## ⚙️ Installation & Setup

### Requirements
- Node.js (version 16+)
- npm or yarn

### Installation Steps
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run serve
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## 📖 Usage Guide

1. **Year Selection**: Use the navigator at the top (Navbar) to select the year.
2. **Department Navigation**: Click a department card on the home page.
3. **Major Selection**: Choose a major and a level (Undergraduate or Graduate).
4. **Semester Browsing**: Use the switcher at the top of the table to change the semester.
5. **Details**: Click on a subject name in the table to open a modal with full description, literature, and passing conditions.

---
Project created to simplify navigation through complex academic structures.
