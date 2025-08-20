import React from "react";

const Header: React.FC = () => {
    return (
        <header style={{ backgroundColor: "#f5f5f5", padding: "10px" }}>
            <h1>Tend</h1>
        </header>
    );
};

const Navbar: React.FC = () => {
    return (
        <nav style={{ backgroundColor: "#ddd", padding: "10px" }}>
            <ul style={{ display: "flex", gap: "10px", listStyle: "none", margin: 0, padding: 0 }}>
                <li>Cart</li>
                <li>Cart</li>
                <li>Cart</li>
            </ul>
        </nav>
    );
};

const Menu: React.FC = () => {
    return (
        <aside style={{ width: "200px", backgroundColor: "#eee", padding: "10px" }}>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                <li>Cart</li>
                <li>Cart</li>
                <li>Cart</li>
                <li>Cart</li>
                <li>Cart</li>
                <li>Cart</li>
                <li>Cart</li>
            </ul>
        </aside>
    );
};

const Cart: React.FC = () => {
    return (
        <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
            Cart
        </div>
    );
};

const Main: React.FC = () => {
    return (
        <main style={{ flex: 1, padding: "10px" }}>
            <h2>Artice</h2>
            <Cart />
            <Cart />
            <Cart />
        </main>
    );
};

const UserLayout: React.FC = () => {
    return (
        <div>
            <Header />
            <Navbar />
            <div style={{ display: "flex" }}>
                <Menu />
                <Main />
            </div>
        </div>
    );
};

export default UserLayout;