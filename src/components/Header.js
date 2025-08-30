import React from 'react';
import './styles/header.css';

function Header() {
    return (
        <header className="site-header">
            <div className="header-content">
                <h1>React WordPress Site</h1>
                <nav>
                    <ul>
                        <li><a href="#home">Accueil</a></li>
                        <li><a href="#about">À propos</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;