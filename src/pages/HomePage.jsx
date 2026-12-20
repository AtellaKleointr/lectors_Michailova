import About from '../components/About.jsx';
import Hero from '../components/Hero.jsx';
import Partners from '../components/Partners.jsx';

export default function HomePage() {
    return (
        <div className="page-stack">
            <Hero />
            <About />
            <Partners />
        </div>
    );
}