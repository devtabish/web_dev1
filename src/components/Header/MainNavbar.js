import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useTheme } from '../../utils/useTheme';
import { profile } from '../../pages/Home/utils/portfolioData';
const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];
const MainNavbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);
    return (_jsxs("nav", { className: 'fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-gray-900/90 backdrop-blur border-b border-gray-200 dark:border-gray-700', children: [_jsxs("div", { className: 'max-w-6xl mx-auto flex items-center justify-between px-4 h-16', children: [_jsx("a", { href: '#hero', className: 'text-xl font-bold text-gray-900 dark:text-white', children: profile.name }), _jsxs("ul", { className: 'hidden md:flex items-center gap-6', children: [links.map((l) => (_jsx("li", { children: _jsx("a", { href: l.href, className: 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400', children: l.label }) }, l.href))), _jsx("li", { children: _jsx("button", { onClick: toggleTheme, className: 'px-3 py-1 border rounded text-gray-900 dark:text-white border-gray-400', children: theme === 'dark' ? '☀️ Light' : '🌙 Dark' }) })] }), _jsxs("div", { className: 'flex md:hidden items-center gap-3', children: [_jsx("button", { onClick: toggleTheme, className: 'text-xl', children: theme === 'dark' ? '☀️' : '🌙' }), _jsx("button", { onClick: () => setOpen(!open), className: 'text-2xl text-gray-900 dark:text-white', "aria-label": 'Menu', children: open ? '✕' : '☰' })] })] }), open && (_jsx("ul", { className: 'md:hidden px-4 pb-4 flex flex-col gap-3', children: links.map((l) => (_jsx("li", { children: _jsx("a", { href: l.href, onClick: () => setOpen(false), className: 'block text-gray-700 dark:text-gray-300', children: l.label }) }, l.href))) }))] }));
};
export default MainNavbar;
