import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../../styles/layout.css";

const MainLayout = () => {
    return (
        <div className="min-h-screen flex flex-col gradient-bg">
            <Navbar />
            <main className="flex items-center justify-center container min-h-screen mx-auto px-4 py-8">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
