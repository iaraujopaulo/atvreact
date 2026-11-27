
import { Link } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <h3>Menu</h3>

            <ul>
                <li><Link to="/">Início</Link></li>
                <li><Link to="/about">Sobre nós</Link></li>
                <li><Link to="/contact">Contato</Link></li>
                <li><Link to="/user/1">Perfil</Link></li>
            </ul>
        </aside>
    );
}

export default Sidebar;
