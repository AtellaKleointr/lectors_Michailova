import React from 'react';

function LecturerCard({ teacher, onClick, isFavorite, onToggleFavorite }) {
    return (
        <div className="lecturer-card" onClick={onClick}>
            <img
                className="lecturer-photo"
                src={teacher.photo}
                alt={teacher.name}
                onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentNode.querySelector('.photo-placeholder')?.style?.setProperty('display', 'flex');
                }}
            />
            <div className="lecturer-info">
                <div className="lecturer-name">{teacher.name}</div>
                <div className="lecturer-degree">{teacher.degree}</div>
                <div className="lecturer-exp">Стаж: {teacher.experience} лет</div>
                <div className="lecturer-courses">
                    {teacher.courses.map((c) => c.title).join(' · ')}
                </div>
            </div>

            {/* 👇 Кнопка «избранное» */}
            <button
                className={'favorite-btn' + (isFavorite ? ' favorite-btn--active' : '')}
                onClick={(e) => {
                    e.stopPropagation();   // клик по звезде не открывает страницу лектора
                    onToggleFavorite && onToggleFavorite();
                }}
                aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
                title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
            >
                {isFavorite ? '★' : '☆'}
            </button>
        </div>
    );
}

export default LecturerCard;