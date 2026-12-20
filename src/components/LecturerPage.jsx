import { useState } from 'react';
import BookingModal from './BookingModal.jsx';
import '../styles/lecturerPage.css';

export default function LecturerPage({ teacher, onBack }) {
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <section className="lecturer-page" aria-labelledby="lecturer-name">
            <button type="button" className="back-btn" onClick={onBack}>
                ← Назад к списку
            </button>

            <div className="lecturer-profile">
                <div className="profile-sidebar">
                    {teacher.photo && (
                        <img
                            className="profile-photo"
                            src={teacher.photo}
                            alt={teacher.name}
                            onError={(event) => { event.currentTarget.hidden = true; }}
                        />
                    )}
                    <h1 className="profile-name" id="lecturer-name">{teacher.name}</h1>
                    <p className="profile-degree">{teacher.degree}</p>
                    <div className="profile-details">
                        <p><strong>Стаж:</strong> {teacher.experience} лет</p>
                        <p><strong>Образование:</strong> {teacher.education}</p>
                        {teacher.description && <p>{teacher.description}</p>}
                    </div>
                    <button
                        type="button"
                        className="book-btn-large"
                        onClick={() => setIsBookingOpen(true)}
                    >
                        Записаться на занятие
                    </button>
                </div>

                <div className="profile-content">
                    <h2>Преподаваемые дисциплины</h2>
                    <div className="courses-list">
                        {teacher.courses?.map((course) => (
                            <article key={course.title} className="course-item">
                                <h3>{course.title}</h3>
                                <p>{course.description}</p>
                                <ul>
                                    {course.topics?.map((topic) => <li key={topic}>{topic}</li>)}
                                </ul>
                            </article>
                        ))}
                    </div>

                    <h2>Тарифы</h2>
                    <div className="tariffs-list">
                        {teacher.tariffs?.map((tariff) => (
                            <div key={tariff.name} className="tariff-item">
                                <span>{tariff.name}</span>
                                <strong>{tariff.price}</strong>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {isBookingOpen && (
                <BookingModal teacher={teacher} onClose={() => setIsBookingOpen(false)} />
            )}
        </section>
    );
}