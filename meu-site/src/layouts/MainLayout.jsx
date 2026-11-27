
import { Outlet } from "react-router-dom";

import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function MainLayout() {
    return (
        <div className="layout">

            <Header />

            <div className="content-area">

                <Sidebar />

                <main className="main">
                    <Outlet />
                </main>

            </div>

            <Footer />

        </div>
    );
}

export default MainLayout;
