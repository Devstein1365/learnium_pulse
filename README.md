# LearniumPulse — AI Study & Course Workspace

An interactive, responsive learning workspace built with **Vue 3 (Composition API)**, **Pinia**, **Vue Router**, and **Tailwind CSS v4**. Designed to help learners browse structured technical tracks, work through modular lessons, persist personal notes, and generate quick study recaps or self-check prompts.

🔗 **Live Demo:** [learnium-pulse.vercel.app](https://learnium-pulse.vercel.app/)  
💻 **Author:** [Oga Gospel Oligwu](https://github.com/Devstein1365)

---

## Preview

### Course Catalog & Progress Tracking
![LearniumPulse Dashboard](./src/assets/screenshots/dashboard.png)

### Interactive Lesson Workspace & AI Study Assistant
![LearniumPulse Lesson Workspace](./src/assets/screenshots/workspace.png)

---

## ✨ Key Features

- **Course & Track Catalog (`/`):** Displays structured learning paths with live search filtering across titles, categories, and descriptions, plus per-course completion progress bars.
- **Interactive Lesson Workspace (`/course/:courseId`):** Dynamic route-driven workspace featuring a lesson sidebar navigator, completion status toggling, and Previous/Next lesson navigation.
- **AI Study Assistant Panel:** Built with a dedicated `useStudyAssistant` composable handling async loading, error states, and mode switching (**Generate Recap** vs. **Self-Check Prompt**).
- **Auto-Saved Per-Lesson Notes:** Scratchpad bound with `v-model` and `watch()` that saves personal study notes automatically per lesson.
- **Persistent Global State:** Powered by a **Pinia** setup store (`useStudyStore`) synced to `localStorage` via deep watchers so progress and notes persist across sessions.

---

## 🛠️ Tech Stack

- **Framework:** Vue 3 (`<script setup>` Composition API)
- **State Management:** Pinia (Setup Store pattern)
- **Routing:** Vue Router 4 (Dynamic route params & lazy-loaded views)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide Vue Next
- **Build Tool & Deployment:** Vite & Vercel

---

## 📂 Project Structure

```text
src/
├── assets/
│   └── main.css                # Tailwind CSS v4 entry
├── components/
│   └── CourseCard.vue          # Reusable course card (defineProps & defineEmits)
├── composables/
│   └── useStudyAssistant.js    # Encapsulated async study helper state & logic
├── router/
│   └── index.js                # Client-side routes (/ and /course/:courseId)
├── stores/
│   └── studyStore.js           # Pinia store with computed metrics & localStorage sync
├── views/
│   ├── HomeView.vue            # Course catalog & search filtering
│   └── CourseView.vue          # Lesson reader, AI study assistant & notes scratchpad
├── App.vue                     # Persistent top navigation & global progress badge
└── main.js                     # Application entry point
```

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Devstein1365/learnium-pulse.git
   cd learnium-pulse
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```