import { Link } from 'react-router-dom';

export default function LecturerCard({ teacher, filter }) {
    if (import.meta.env.DEV) {
        console.log('Рендер карточки: ' + teacher.name);
    }

    const pathname = '/lecturers/' + encodeURIComponent(teacher.id);
    const search = filter === 'all' ? '' : '?gender=' + filter;

    return (
        <Link className="lecturer-card" to={{ pathname, search }} state={{ fromList: true }}>
            {teacher.photo && (
                <img
                    className="lecturer-photo"
                    src={teacher.photo}
                    alt=""
                    onError={(event) => { event.currentTarget.hidden = true; }}
                />
            )}
            <div className="lecturer-info">
                <div className="lecturer-name">{teacher.name}</div>
                <div className="lecturer-degree">{teacher.degree}</div>
                <div className="lecturer-exp">Стаж: {teacher.experience} лет</div>
                <div className="lecturer-courses">
                    {teacher.courses?.map((course) => course.title).join(' · ')}
                </div>
            </div>
        </Link>
    );
}