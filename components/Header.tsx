import React from 'react'

const Header = () => {
    return (
<nav className="w-full top-0 fixed bg-black z-50 
                shadow-[0_4px_12px_rgba(16,185,129,0.5)]">
            {/* Logo */}
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <h1 className="text-xl font-bold text-gray-200">Shristi Bajracharya</h1>
                <ul className="md:flex hidden gap-8 text-gray-100 font-medium">
                    <li><a href="#about" className="hover:text-emerald-400 transition-colors">About</a></li>
                    <li><a href="#projects" className="hover:text-emerald-400 transition-colors">Projects</a></li>
                    <li><a href="#resume" className="hover:text-emerald-400 transition-colors">Resume</a></li>
                    <li><a href="#blogs" className="hover:text-emerald-400 transition-colors">Blog</a></li>
                    <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
                </ul>
            </div>
        </nav>
    )
}

export default Header