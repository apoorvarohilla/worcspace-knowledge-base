import React from 'react';
import { Search, Bell, ChevronDown, LayoutGrid } from 'lucide-react';

const Header = () => {
    return (
        <header className="h-16 bg-secondary flex items-center justify-between px-6 sticky top-0 z-50">
            {/* Left Section */}
            <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <LayoutGrid className="text-white w-5 h-5" />
                    </div>
                    <span className="text-white font-bold text-xl tracking-tight">Worcspace</span>
                </div>

                <div className="flex items-center gap-2 bg-indigo-900/40 px-3 py-1.5 rounded-md border border-white/10 cursor-pointer">
                    <span className="text-white text-sm font-medium">Worcspace 1</span>
                    <ChevronDown className="text-white/60 w-4 h-4" />
                </div>
            </div>

            {/* Search Section */}
            <div className="flex-1 max-w-2xl px-8">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-white/10 border border-white/10 rounded-lg py-1.5 pl-10 pr-12 text-white text-sm outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-white/40"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <span className="text-[10px] text-white/40 bg-white/5 border border-white/10 px-1 rounded">⌘K</span>
                    </div>
                </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                <button className="relative text-white/80 hover:text-white transition-colors">
                    <Bell className="w-5 h-5" />
                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-red-500 rounded-full border-2 border-secondary"></span>
                </button>

                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-indigo-400 rounded-full flex items-center justify-center font-bold text-secondary text-xs">
                        GK
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
