
import { useParams } from "react-router-dom";

function User() {

    const { id } = useParams();

    return (
        <section>
            <h2>Perfil do Usuário</h2>

            <p>
                Você está visualizando o perfil
                do usuário número: <strong>{id}</strong>
            </p>

        </section>
    );
}

export default User;
