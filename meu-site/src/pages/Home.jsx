
import { Link } from "react-router-dom";

function Home() {
    return (
        <section>
            <h2>Bem-vindo à Home!</h2>

            <p>
                Esta é a página inicial do nosso site React.
                Aqui estamos aprendendo a trabalhar com rotas
                e componentes.
            </p>

            <Link to="/about">
                Conheça nossa página Sobre
            </Link>
        </section>
    );
}

export default Home;
