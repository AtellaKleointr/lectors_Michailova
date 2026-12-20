import { useLocation, useNavigate, useParams } from 'react-router-dom';
import LecturerPage from '../components/LecturerPage.jsx';
import { teachers } from '../data/teachers.js';
import NotFound from './NotFound.jsx';

export default function LecturerDetailPage() {
    const { id } = useParams();
    const { search, state } = useLocation();
    const navigate = useNavigate();
    const teacher = teachers.find((item) => String(item.id) === id);

    if (!teacher) {
        return <NotFound lecturerMissing />;
    }

    function backToList() {
        if (state?.fromList) {
            navigate(-1);
            return;
        }

        navigate({ pathname: '/lecturers', search }, { replace: true });
    }

    return <LecturerPage key={teacher.id} teacher={teacher} onBack={backToList} />;
}