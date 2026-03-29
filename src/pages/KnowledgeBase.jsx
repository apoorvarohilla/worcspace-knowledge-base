import React from 'react';
import { Search, Plus, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import KnowledgeCard from '../components/KnowledgeCard';

const KnowledgeBase = ({ onCreateNew }) => {
    const cards = Array(6).fill({
        title: "Test",
        description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: "14/07/2025"
    });

    return (
        <div className="flex-1 bg-background px-8 py-8 flex flex-col">
            {/* Page Header */}
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-slate-800">Knowledge Base</h1>

                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-white border border-slate-200 rounded-lg py-2 pl-10 pr-4 text-sm outline-none focus:ring-1 focus:ring-primary w-64 placeholder:text-slate-400"
                        />
                    </div>

                    <button
                        onClick={onCreateNew}
                        className="btn-primary shadow-sm active:scale-95 transition-transform"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Create New</span>
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 flex-1">
                {cards.map((card, index) => (
                    <KnowledgeCard key={index} {...card} />
                ))}
            </div>

            {/* Pagination Footer */}
            <div className="mt-auto pt-10 flex items-center justify-between text-sm text-slate-500">
                <div>6 rows</div>

                <div className="flex items-center gap-8">
                    <div className="flex items-center gap-4">
                        <span>Rows per page</span>
                        <div className="flex items-center gap-1 bg-white border border-slate-200 px-2 py-1.5 rounded-md cursor-pointer">
                            <span>10</span>
                            <ChevronLeft className="w-4 h-4 -rotate-90" />
                        </div>
                    </div>

                    <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
                        <span>page 1 of 1</span>
                        <div className="flex items-center gap-1">
                            <button disabled className="p-1.5 text-slate-300 hover:bg-slate-100 rounded-md transition-colors"><ChevronsLeft className="w-4 h-4" /></button>
                            <button disabled className="p-1.5 text-slate-300 hover:bg-slate-100 rounded-md transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                            <button disabled className="p-1.5 text-slate-300 hover:bg-slate-100 rounded-md transition-colors"><ChevronRight className="w-4 h-4" /></button>
                            <button disabled className="p-1.5 text-slate-300 hover:bg-slate-100 rounded-md transition-colors"><ChevronsRight className="w-4 h-4" /></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KnowledgeBase;
