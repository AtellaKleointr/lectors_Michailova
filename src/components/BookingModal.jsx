import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import '../styles/modal.css';

export default function BookingModal({ teacher, onClose }) {
    const [name, setName] = useState('');
    const [contact, setContact] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const nameInput = useRef(null);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement;
        document.body.style.overflow = 'hidden';
        nameInput.current?.focus();

        function handleKeyDown(event) {
            if (event.key === 'Escape') onClose();
        }

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = previousOverflow;
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
                previousFocus.focus();
            }
        };
    }, [onClose]);

    function handleSubmit(event) {
        event.preventDefault();
        if (name.trim() && contact.trim()) setIsSuccess(true);
    }

    return createPortal(
        <div
            className="modal-overlay"
            onClick={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="booking-title">
                <button type="button" className="modal-close" aria-label="Закрыть" onClick={onClose}>✕</button>

                {isSuccess ? (
                    <div className="modal-success" role="status">
                        <h2 id="booking-title">Заявка отправлена! 🎉</h2>
                        <p>Мы свяжемся с вами для подтверждения записи к лектору <strong>{teacher.name}</strong>.</p>
                        <button type="button" className="btn-primary" onClick={onClose}>Отлично</button>
                    </div>
                ) : (
                    <>
                        <h2 id="booking-title" className="modal-title">Запись на занятие</h2>
                        <p className="modal-subtitle">Вы записываетесь к лектору <strong>{teacher.name}</strong>.</p>
                        <form className="booking-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="booking-name">Ваше имя</label>
                                <input
                                    ref={nameInput}
                                    id="booking-name"
                                    placeholder="Иван Иванов"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="booking-contact">Телефон или Email</label>
                                <input
                                    id="booking-contact"
                                    placeholder="+7 (999) 123-45-67"
                                    value={contact}
                                    onChange={(event) => setContact(event.target.value)}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn-primary">Отправить заявку</button>
                        </form>
                    </>
                )}
            </div>
        </div>,
        document.getElementById('modal-root') ?? document.body,
    );
}