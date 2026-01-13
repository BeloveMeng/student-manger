import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { StudentListPage } from './pages/StudentListPage';
import { AddStudentPage } from './pages/AddStudentPage';
import { StudentDetailPage } from './pages/StudentDetailPage';
import { StatsPage } from './pages/StatsPage';
import { MajorsPage } from './pages/MajorsPage';
import { SettingsPage } from './pages/SettingsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="students" element={<StudentListPage />} />
          <Route path="students/new" element={<AddStudentPage />} />
          <Route path="students/:id" element={<StudentDetailPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="majors" element={<MajorsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;