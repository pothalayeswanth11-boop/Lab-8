import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { auth, logout } = useContext(AuthContext);

    console.log('Navbar re-rendered (Theme/Auth consumer)');

    return (
        <nav className={`navbar ${theme}`}>
            <h2>Global State Dashboard</h2>
            <div className="nav-controls">
                <button onClick={toggleTheme}>
                    Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
                </button>
                {auth.isAuthenticated ? (
                    <>
                        <span className="welcome-msg">Welcome, {auth.user.name}</span>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <span className="welcome-msg">Not logged in</span>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
