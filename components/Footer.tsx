import React from 'react'

const Footer = () => {
    return (
        <footer className="w-full bg-black py-4 shadow-[0_-4px_12px_rgba(16,185,129,0.5)]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <h1 className="text-lg font-semibold text-white">Shristi Bajracharya</h1>
                    <div className="text-sm text-gray-400">
                        © {new Date().getFullYear()} Shristi Bajracharya · Built with ❤️ & Next.js
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer