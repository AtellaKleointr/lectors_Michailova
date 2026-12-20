import { useSearchParams } from 'react-router-dom';
import { teachers } from '../data/teachers.js';
import LecturerCard from './LecturerCard.jsx';
import '../styles/lecturers.css';

const filters = [
    { value: 'all', label: 'Все' },
    { value: 'male', label: 'Мужчины' },
    { value: 'female', label: 'Женщины' },
];

export default function Lecturers() {
    const [params, setParams] = useSearchParams();
    const gender = params.get('gender');
    const filter = filters.find(({ value }) => value === gender)?.value ?? 'all';
    const visibleTeachers =
        filter === 'all' ? teachers : teachers.filter((teacher) => teacher.gender === filter);

    function changeFilter(value) {
        setParams(value === 'all' ? {} : { gender: value }, { replace: true });
    }

    return (
        <section className="lecturers-section">
            <h1 className="lecturers-label">Лекторы</h1>
            <div className="lecturers-filters" aria-label="Фильтр лекторов" role="group">
                {filters.map(({ value, label }) => (
                    <button
                        key={value}
                        type="button"
                        className={filter === value ? 'active' : ''}
                        aria-pressed={filter === value}
                        onClick={() => changeFilter(value)}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <div className="lecturers-grid">
                {visibleTeachers.map((teacher) => (
                    <LecturerCard key={teacher.id} teacher={teacher} filter={filter} />
                ))}
            </div>
            {visibleTeachers.length === 0 && <p>Лекторы не найдены.</p>}
        </section>
    );
}