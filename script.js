// ===========================
// Course Data Storage
// ===========================

const coursesData = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    description:
      "Learn HTML, CSS, and JavaScript from scratch. Build your first website and understand core web technologies.",
    icon: "🌐",
    lessons: [
      { id: 1, title: "Introduction to HTML", description: "Learn HTML structure and basic tags", duration: "15 min" },
      { id: 2, title: "CSS Styling Basics", description: "Style your web pages with CSS", duration: "20 min" },
      {
        id: 3,
        title: "JavaScript Fundamentals",
        description: "Learn programming basics with JavaScript",
        duration: "30 min",
      },
      {
        id: 4,
        title: "Building Your First Website",
        description: "Put it all together in a project",
        duration: "45 min",
      },
      { id: 5, title: "Responsive Design", description: "Make your website mobile-friendly", duration: "25 min" },
    ],
  },
  {
    id: 2,
    title: "Python Programming",
    description:
      "Master Python programming from beginner to advanced. Learn data structures, algorithms, and real-world applications.",
    icon: "🐍",
    lessons: [
      { id: 1, title: "Python Basics", description: "Variables, data types, and operators", duration: "20 min" },
      { id: 2, title: "Control Flow", description: "If statements, loops, and logic", duration: "25 min" },
      { id: 3, title: "Functions and Modules", description: "Write reusable code", duration: "30 min" },
      { id: 4, title: "Data Structures", description: "Lists, dictionaries, and sets", duration: "35 min" },
      { id: 5, title: "Object-Oriented Programming", description: "Classes and objects in Python", duration: "40 min" },
      { id: 6, title: "File Handling", description: "Read and write files", duration: "20 min" },
    ],
  },
  {
    id: 3,
    title: "Digital Marketing Essentials",
    description:
      "Understand SEO, social media marketing, content strategy, and analytics to grow your online presence.",
    icon: "📱",
    lessons: [
      {
        id: 1,
        title: "Introduction to Digital Marketing",
        description: "Overview of digital marketing landscape",
        duration: "15 min",
      },
      { id: 2, title: "SEO Fundamentals", description: "Search engine optimization basics", duration: "30 min" },
      { id: 3, title: "Social Media Strategy", description: "Build your social media presence", duration: "25 min" },
      { id: 4, title: "Content Marketing", description: "Create engaging content", duration: "30 min" },
      { id: 5, title: "Email Marketing", description: "Build and nurture your email list", duration: "20 min" },
      { id: 6, title: "Analytics and Metrics", description: "Measure your marketing success", duration: "25 min" },
    ],
  },
  {
    id: 4,
    title: "Data Science with R",
    description: "Learn data analysis, visualization, and statistical modeling using R programming language.",
    icon: "📊",
    lessons: [
      { id: 1, title: "Introduction to R", description: "R basics and RStudio setup", duration: "20 min" },
      { id: 2, title: "Data Manipulation", description: "Work with data frames and tibbles", duration: "30 min" },
      { id: 3, title: "Data Visualization", description: "Create charts with ggplot2", duration: "35 min" },
      {
        id: 4,
        title: "Statistical Analysis",
        description: "Descriptive and inferential statistics",
        duration: "40 min",
      },
      { id: 5, title: "Machine Learning Basics", description: "Introduction to ML with R", duration: "45 min" },
    ],
  },
]

// ===========================
// LocalStorage Helper Functions
// ===========================

/**
 * Get completion status for a specific course and lesson
 * @param {number} courseId - The course ID
 * @param {number} lessonId - The lesson ID
 * @returns {boolean} - Whether the lesson is completed
 */
function getLessonCompletion(courseId, lessonId) {
  const key = `course_${courseId}_lesson_${lessonId}`
  return localStorage.getItem(key) === "true"
}

/**
 * Set completion status for a specific course and lesson
 * @param {number} courseId - The course ID
 * @param {number} lessonId - The lesson ID
 * @param {boolean} completed - Completion status
 */
function setLessonCompletion(courseId, lessonId, completed) {
  const key = `course_${courseId}_lesson_${lessonId}`
  localStorage.setItem(key, completed.toString())
}

/**
 * Calculate progress percentage for a course
 * @param {number} courseId - The course ID
 * @returns {number} - Progress percentage (0-100)
 */
function calculateCourseProgress(courseId) {
  const course = coursesData.find((c) => c.id === courseId)
  if (!course) return 0

  const totalLessons = course.lessons.length
  const completedLessons = course.lessons.filter((lesson) => getLessonCompletion(courseId, lesson.id)).length

  return Math.round((completedLessons / totalLessons) * 100)
}

// ===========================
// Home Page - Render Courses
// ===========================

/**
 * Render all courses on the home page
 */
function renderCourses() {
  const coursesGrid = document.getElementById("coursesGrid")
  if (!coursesGrid) return

  coursesGrid.innerHTML = ""

  coursesData.forEach((course) => {
    const progress = calculateCourseProgress(course.id)
    const lessonCount = course.lessons.length

    const courseCard = document.createElement("a")
    courseCard.href = `course-detail.html?id=${course.id}`
    courseCard.className = "course-card"

    courseCard.innerHTML = `
            <div class="course-image">${course.icon}</div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <p class="course-description">${course.description}</p>
                <div class="course-meta">
                    <span class="course-lessons">📚 ${lessonCount} lessons</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${progress}%"></div>
                    </div>
                    <span class="progress-text">${progress}%</span>
                </div>
            </div>
        `

    coursesGrid.appendChild(courseCard)
  })
}

// ===========================
// Course Detail Page
// ===========================

/**
 * Render course detail page with lessons
 * @param {string} courseId - The course ID from URL parameter
 */
function renderCourseDetail(courseId) {
  const course = coursesData.find((c) => c.id === Number.parseInt(courseId))
  if (!course) {
    window.location.href = "index.html"
    return
  }

  // Render course header
  const courseHeader = document.getElementById("courseHeader")
  if (courseHeader) {
    courseHeader.innerHTML = `
            <h2>${course.title}</h2>
            <p>${course.description}</p>
        `
  }

  // Render lessons
  renderLessons(course)

  // Update progress
  updateProgress(course.id)
}

/**
 * Render lessons list for a course
 * @param {Object} course - The course object
 */
function renderLessons(course) {
  const lessonsList = document.getElementById("lessonsList")
  if (!lessonsList) return

  lessonsList.innerHTML = ""

  course.lessons.forEach((lesson) => {
    const isCompleted = getLessonCompletion(course.id, lesson.id)

    const lessonItem = document.createElement("div")
    lessonItem.className = `lesson-item ${isCompleted ? "completed" : ""}`
    lessonItem.id = `lesson-${lesson.id}`

    lessonItem.innerHTML = `
            <div class="lesson-info">
                <input 
                    type="checkbox" 
                    class="lesson-checkbox" 
                    id="checkbox-${lesson.id}"
                    ${isCompleted ? "checked" : ""}
                    onchange="toggleLessonCompletion(${course.id}, ${lesson.id})"
                >
                <div class="lesson-content">
                    <h4>${lesson.title}</h4>
                    <p>${lesson.description}</p>
                </div>
            </div>
            <span class="lesson-duration">${lesson.duration}</span>
        `

    lessonsList.appendChild(lessonItem)
  })
}

/**
 * Toggle lesson completion status
 * @param {number} courseId - The course ID
 * @param {number} lessonId - The lesson ID
 */
function toggleLessonCompletion(courseId, lessonId) {
  const currentStatus = getLessonCompletion(courseId, lessonId)
  const newStatus = !currentStatus

  // Update localStorage
  setLessonCompletion(courseId, lessonId, newStatus)

  // Update UI
  const lessonItem = document.getElementById(`lesson-${lessonId}`)
  if (lessonItem) {
    if (newStatus) {
      lessonItem.classList.add("completed")
    } else {
      lessonItem.classList.remove("completed")
    }
  }

  // Update progress bar
  updateProgress(courseId)
}

/**
 * Update progress bar and percentage
 * @param {number} courseId - The course ID
 */
function updateProgress(courseId) {
  const progress = calculateCourseProgress(courseId)

  const progressFill = document.getElementById("progressFill")
  const progressText = document.getElementById("progressText")

  if (progressFill) {
    progressFill.style.width = `${progress}%`
  }

  if (progressText) {
    progressText.textContent = `${progress}%`
  }
}

// ===========================
// Utility Functions
// ===========================

/**
 * Get course by ID
 * @param {number} courseId - The course ID
 * @returns {Object|null} - The course object or null
 */
function getCourseById(courseId) {
  return coursesData.find((c) => c.id === courseId) || null
}

/**
 * Reset all course progress (for testing/demo purposes)
 */
function resetAllProgress() {
  if (confirm("Are you sure you want to reset all progress? This cannot be undone.")) {
    localStorage.clear()
    location.reload()
  }
}
