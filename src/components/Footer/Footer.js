import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { profile } from '../../pages/Home/utils/portfolioData';
const links = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
];
const socials = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Email', href: `mailto:${profile.email}` },
];
const Footer = () => {
    return (_jsxs("footer", { className: 'px-6 py-10 bg-gray-100 text-gray-700 dark:bg-gray-950 dark:text-gray-300 border-t border-gray-200 dark:border-gray-800', children: [_jsxs("div", { className: 'max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left', children: [_jsxs("div", { children: [_jsx("p", { className: 'text-lg font-bold text-gray-900 dark:text-white', children: profile.name }), _jsx("p", { className: 'text-sm', children: profile.role })] }), _jsx("ul", { className: 'flex flex-wrap justify-center gap-5', children: links.map((l) => (_jsx("li", { children: _jsx("a", { href: l.href, className: 'hover:text-blue-600 dark:hover:text-blue-400', children: l.label }) }, l.href))) }), _jsx("ul", { className: 'flex flex-wrap justify-center gap-5', children: socials.map((s) => (_jsx("li", { children: _jsx("a", { href: s.href, target: '_blank', rel: 'noreferrer', className: 'hover:text-blue-600 dark:hover:text-blue-400', children: s.label }) }, s.label))) })] }), _jsxs("p", { className: 'mt-8 text-center text-sm text-gray-500', children: ["\u00A9 ", new Date().getFullYear(), " ", profile.name, ". All rights reserved."] })] }));
};
export default Footer;
