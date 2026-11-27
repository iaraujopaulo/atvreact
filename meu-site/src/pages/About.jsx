
import { Link } from "react-router-dom";

function About() {
    return (
        <section>
            <h2>Sobre Nós</h2>

            <p>
                Somos um projeto desenvolvido para praticar
                React Router, componentes e navegação
                entre páginas.
            </p>

            <Link to="/contact">
                Entre em contato
            </Link>
        </section>
    );
}

export default About;
