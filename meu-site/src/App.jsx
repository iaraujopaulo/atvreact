
import React, { Suspense } from "react";

import {
    Routes,
    Route
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

// Carregamento sob demanda
const Home = React.lazy(() => import("./pages/Home"));
const About = React.lazy(() => import("./pages/About"));
const Contact = React.lazy(() => import("./pages/Contact"));
const User = React.lazy(() => import("./pages/User"));
const NotFound = React.lazy(() => import("./pages/NotFound"));

import "./App.css";

function App() {
    return (
        <Suspense fallback={<p className="loading">Carregando página...</p>}>

            <Routes>

                <Route element={<MainLayout />}>

                    <Route path="/" element={<Home />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/user/:id" element={<User />} />

                    <Route path="*" element={<NotFound />} />

                </Route>

            </Routes>

        </Suspense>
    );
}

export default App;
