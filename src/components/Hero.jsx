import { Link } from 'react-router-dom';
import heroImage from '../data/images/1.png';
import '../styles/hero.css';

const partnersLine =
    'Ведущие компании доверяют нам: ICL • ТАТНЕФТЬ • Сбер • Яндекс • VK • МТС • Ростелеком •';

export default function Hero() {
    return (
        <section className="hero-section">
            <div className="hero-image">
                <img src={heroImage} alt="Лектор ведёт занятие" />
            </div>

            <div className="hero-content">
                <div className="hero-badge">🚀 Более 5000 довольных студентов</div>
                <h1 className="hero-title">
                    Наши лекторы — признанные специалисты в своих областях,
                    готовые делиться опытом и знаниями.
                </h1>
                <p className="hero-subtitle">
                    Получите практические навыки от экспертов из МФТИ, МГУ и ВШЭ.
                    Индивидуальный подход, реальные кейсы и помощь в трудоустройстве.
                </p>

                <div className="hero-actions">
                    <Link className="hero-cta-button" to="/lecturers">
                        Выбрать лектора
                    </Link>
                    <span className="hero-guarantee">✓ Первое занятие — бесплатно</span>
                </div>
            </div>

            <div className="hero-marquee-container">
                <div className="hero-marquee">
                    <span>{partnersLine}</span>
                    <span aria-hidden="true">{partnersLine}</span>
                </div>
            </div>
        </section>
    );
}