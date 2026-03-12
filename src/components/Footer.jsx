import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import './Footer.css';

const Footer = () => {
    const { theme } = useContext(ThemeContext);

    console.log('Footer re-rendered (Theme consumer only)');

    return (
        <footer className={`footer ${theme}`}>
            <p>&copy; {new Date().getFullYear()} React Context Global State Lab.</p>
        </footer>
    );
};

export default Footer;
