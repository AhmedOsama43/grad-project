import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardLayout from './components/DashboardLayout'

// Pages
import Auth         from './pages/Auth'
import Home         from './pages/Home'
import About        from './pages/About'
import CoursesHub   from './pages/CoursesHub'      // ← replaces old Courses
import CourseDetail from './pages/CourseDetail'
import CourseMap    from './pages/CourseMap'         // ← NEW
import LessonPlayer from './pages/LessonPlayer'      // ← NEW
import Community    from './pages/Community'
import Contact      from './pages/Contact'
import Login        from './pages/Login'
import Register     from './pages/Register'
import Profile      from './pages/Profile'
import Leaderboard  from './pages/Leaderboard'
import Certificates from './pages/Certificates'
import Chat         from './pages/Chat'
import QuizPlayer   from './pages/QuizPlayer'

// Dashboards
import StudentDashboard    from './pages/StudentDashboard'
import InstructorDashboard from './pages/InstructorDashboard'

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Auth landing */}
        <Route path="/" element={<Auth />} />

        {/* Learn routes — NO navbar/footer (immersive) */}
        <Route path="/learn/:courseId" element={<CourseMap />} />
        <Route path="/learn/:courseId/:lessonId" element={<LessonPlayer />} />

        {/* Main layout routes */}
        <Route element={<Layout />}>
          <Route path="/home"           element={<Home />} />
          <Route path="/about"          element={<About />} />
          <Route path="/courses"        element={<CoursesHub />} />
          <Route path="/courses/:id"    element={<CourseDetail />} />
          <Route path="/community"      element={<Community />} />
          <Route path="/contact"        element={<Contact />} />
          <Route path="/login"          element={<Login />} />
          <Route path="/register"       element={<Register />} />
          <Route path="/profile"        element={<Profile />} />
          <Route path="/leaderboard"    element={<Leaderboard />} />
          <Route path="/certificates"   element={<Certificates />} />
          <Route path="/chat"           element={<Chat />} />
          <Route path="/quiz/:courseId" element={<QuizPlayer />} />
          <Route path="/quiz"           element={<QuizPlayer />} />
        </Route>

        {/* Dashboards */}
        <Route path="/student-dashboard" element={<DashboardLayout role="student" />}>
          <Route index             element={<StudentDashboard />} />
          <Route path="my-courses" element={<StudentDashboard />} />
          <Route path="progress"   element={<StudentDashboard />} />
        </Route>

        <Route path="/instructor-dashboard" element={<DashboardLayout role="instructor" />}>
          <Route index                  element={<InstructorDashboard />} />
          <Route path="manage-courses"  element={<InstructorDashboard />} />
          <Route path="students"        element={<InstructorDashboard />} />
        </Route>
      </Routes>
    </Router>
  )
}
