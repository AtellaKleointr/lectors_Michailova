import { Link } from 'react-router-dom';

export default function NotFound({ lecturerMissing = false }) {
    return (
        <section className="not-found">
            <h1>{lecturerMissing ? '404 — лектор не найден' : '404 — страница не найдена'}</h1>
            {lecturerMissing ? (
                <Link to="/lecturers">К списку лекторов</Link>
            ) : (
                <Link to="/">На главную</Link>
            )}
        </section>
    );
}