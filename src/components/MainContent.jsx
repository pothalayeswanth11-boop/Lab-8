import React, { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import './MainContent.css';

const MainContent = () => {
    const { auth, login } = useContext(AuthContext);
    const { theme } = useContext(ThemeContext);
    const [usernameInput, setUsernameInput] = useState('');

    // Track renders to demonstrate re-rendering behavior
    const renderCount = useRef(0);
    useEffect(() => {
        renderCount.current += 1;
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (usernameInput.trim()) {
            login(usernameInput);
            setUsernameInput('');
        }
    };

    return (
        <main className={`main-content ${theme}`}>
            <div className="card">
                <h3>Dashboard Overview</h3>
                <p>This component naturally re-renders when Context state changes are consumed.</p>
                <p className="render-count">Component Render Count: <strong>{renderCount.current}</strong></p>

                {!auth.isAuthenticated ? (
                    <form onSubmit={handleLogin} className="login-form">
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={usernameInput}
                            onChange={(e) => setUsernameInput(e.target.value)}
                        />
                        <button type="submit">Log In</button>
                    </form>
                ) : (
                    <div className="user-dashboard">
                        <h4>Private Content</h4>
                        <p>Welcome to your personal dashboard, <strong>{auth.user.name}</strong>.</p>
                        <p>Here is some sensitive data only visible to authenticated users. This state is drawn from the AuthContext global state.</p>
                        <p>User Role: User</p>
                    </div>
                )}
            </div>
        </main>
    );
};

export default MainContent;
