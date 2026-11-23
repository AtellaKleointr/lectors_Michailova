import React, { useState } from 'react';
import { teachers } from '../data/teachers';
import LecturerCard from './LecturerCard';
import LecturerDetail from './LecturerDetail';
import useLocalStorage from '../hooks/useLocalStorage';   // 👈 добавлен импорт
import '../styles/lecturers.css';

function Lecturers({ onOpenLecturer }) {
    const [filter, setFilter] = useState('all');
    const [selected, setSelected] = useState(null);

    // 👇 хук для избранных
    const [favorites, setFavorites] = useLocalStorage('favorite-lecturers', []);

    // 👇 переключатель избранного
    const toggleFavorite = (id) => {
        setFavorites((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        );
    };

    const filtered =
        filter === 'all'
            ? teachers
            : filter === 'favorites'
                ? teachers.filter((t) => favorites.includes(t.id))
                : teachers.filter((t) => t.gender === filter);

    return (
        <section className="lecturers-section">
            <p className="lecturers-label">Лекторы</p>

            {/* Фильтр */}
            <div className="lecturers-filters" style={{ marginTop: 32 }}>
                <button
                    className={filter === 'all' ? 'active' : ''}
                    onClick={() => setFilter('all')}
                >
                    Все
                </button>
                <button
                    className={filter === 'male' ? 'active' : ''}
                    onClick={() => setFilter('male')}
                >
                    Мужчины
                </button>
                <button
                    className={filter === 'female' ? 'active' : ''}
                    onClick={() => setFilter('female')}
                >
                    Женщины
                </button>
                <button
                    className={filter === 'favorites' ? 'active' : ''}
                    onClick={() => setFilter('favorites')}
                >
                    ⭐ Избранные ({favorites.length})
                </button>
            </div>

            {/* Карточки лекторов */}
            <div className="lecturers-grid">
                {filtered.map((t) => (
                    <LecturerCard
                        key={t.id}
                        teacher={t}
                        onClick={() => onOpenLecturer(t)}
                        isFavorite={favorites.includes(t.id)}          // 👈
                        onToggleFavorite={() => toggleFavorite(t.id)}  // 👈
                    />
                ))}
            </div>

            {filter === 'favorites' && filtered.length === 0 && (
                <p className="lecturers-empty">
                    Пока нет избранных лекторов. Нажмите ⭐ на карточке, чтобы добавить.
                </p>
            )}

            {selected && (
                <LecturerDetail teacher={selected} onClose={() => setSelected(null)} />
            )}
        </section>
    );
}

export default Lecturers;