import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Partners from './components/Partners.jsx';
import AboutPage from './pages/AboutPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LecturerDetailPage from './pages/LecturerDetailPage.jsx';
import LecturersPage from './pages/LecturersPage.jsx';
import NotFound from './pages/NotFound.jsx';
import './App.css';

export default function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="lecturers" element={<LecturersPage />} />
                <Route path="lecturers/:id" element={<LecturerDetailPage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="partners" element={<Partners />} />
                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}