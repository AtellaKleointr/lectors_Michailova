import { Link, matchPath, useLocation } from 'react-router-dom';
import '../styles/header.css';

const items = [
    { to: '/', label: 'Главная' },
    { to: '/partners', label: 'Партнёры' },
    { to: '/about', label: 'О нас' },
    { to: '/lecturers', label: 'Лекторы', end: false },
];

export default function Header() {
    const { pathname } = useLocation();

    return (
        <header className="site-header">
            <nav className="site-nav" aria-label="Основное меню">
                {items.map(({ to, label, end = true }) => {
                    const active = Boolean(matchPath({ path: to, end }, pathname));

                    return (
                        <Link
                            key={to}
                            to={to}
                            className={active ? 'nav-link nav-link--active' : 'nav-link'}
                            aria-current={active ? 'page' : undefined}
                        >
                            {label}
                        </Link>
                    );
                })}
            </nav>
        </header>
    );
}