import React from 'react';
import {
    Bot, Cpu, Book, Send, Monitor, Layers, Zap, PlayCircle,
    FileText, Shield, Database, Key, Building, Workflow,
    ChevronRight
} from 'lucide-react';
import { cn } from '../../utils/cn';

const SidebarSection = ({ title, children }) => (
    <div className="mb-6">
        <h3 className="px-4 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            {title}
        </h3>
        <div className="space-y-1">
            {children}
        </div>
    </div>
);

const SidebarItem = ({ icon: Icon, label, active = false }) => (
    <div className={cn(
        "flex items-center gap-3 px-4 py-2 cursor-pointer transition-all duration-200 group relative",
        active ? "bg-indigo-50 text-primary border-r-4 border-primary" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
    )}>
        <Icon className={cn("w-4 h-4", active ? "text-primary" : "text-slate-400 group-hover:text-slate-600")} />
        <span className="text-sm font-medium">{label}</span>
    </div>
);

const Sidebar = () => {
    return (
        <aside className="w-64 border-r border-slate-200 bg-white h-[calc(100vh-64px)] overflow-y-auto py-6 sticky top-16">
            <SidebarSection title="MY PROJECTS">
                <SidebarItem icon={Bot} label="Agents" />
                <SidebarItem icon={Cpu} label="AI Models" />
                <SidebarItem icon={Book} label="Library" />
            </SidebarSection>

            <SidebarSection title="ORCHESTRATOR">
                <SidebarItem icon={Send} label="Published" />
                <SidebarItem icon={Monitor} label="Machines" />
                <SidebarItem icon={Layers} label="Queues" />
                <SidebarItem icon={Zap} label="Triggers" />
                <SidebarItem icon={PlayCircle} label="Jobs" />
                <SidebarItem icon={FileText} label="Executions" />
                <SidebarItem icon={Shield} label="Vault" />
                <SidebarItem icon={Database} label="Knowledge Base" active />
                <SidebarItem icon={Key} label="Key Store" />
            </SidebarSection>

            <SidebarSection title="ADMIN">
                <SidebarItem icon={Building} label="Tenant" />
                <SidebarItem icon={Workflow} label="Integrations" />
            </SidebarSection>
        </aside>
    );
};

export default Sidebar;
