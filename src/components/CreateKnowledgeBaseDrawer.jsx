import React from 'react';
import { X, ChevronDown } from 'lucide-react';
import { cn } from '../utils/cn';

const Drawer = ({ isOpen, onClose }) => {
    return (
        <>
            {/* Backdrop */}
            <div
                className={cn(
                    "fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] transition-opacity duration-300",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Drawer */}
            <div className={cn(
                "fixed right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl z-[101] transform transition-transform duration-300 ease-out flex flex-col",
                isOpen ? "translate-x-0" : "translate-x-full"
            )}>
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-slate-100">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">Create New Knowledge Base</h2>
                        <p className="text-sm text-slate-500 mt-1">Best for quick answers from documents, websites and text files.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-1">
                            Name (Cannot be edited later)<span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">
                            Description
                        </label>
                        <textarea
                            placeholder="Description"
                            rows={4}
                            className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 resize-none"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">
                            Vector Store<span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <div className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-between cursor-pointer focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
                                <span className="text-slate-700">Qdrant</span>
                                <ChevronDown className="w-4 h-4 text-slate-400" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-sm font-semibold text-slate-700">
                            LLM Embedding Model<span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <div className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-between cursor-pointer focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all text-sm">
                                <span className="text-slate-700">text-embedding-ada-002</span>
                                <ChevronDown className="w-4 h-4 text-slate-400" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-slate-100 flex justify-end">
                    <button
                        className="btn-primary"
                        onClick={onClose}
                    >
                        Create
                    </button>
                </div>
            </div>
        </>
    );
};

export default Drawer;
