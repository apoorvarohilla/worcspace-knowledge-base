import React from 'react';
import { MoreVertical } from 'lucide-react';

const KnowledgeCard = ({ title, description, createdOn }) => {
    return (
        <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-sm transition-shadow group relative">
            <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-slate-900 group-hover:text-primary transition-colors cursor-pointer">{title}</h3>
                <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-4 h-4" />
                </button>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed line-clamp-3 mb-6">
                {description || "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy"}
            </p>

            <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-[11px] text-slate-400">
                <span>Created On: {createdOn || "14/07/2025"}</span>
            </div>
        </div>
    );
};

export default KnowledgeCard;
