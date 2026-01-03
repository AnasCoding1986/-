import React from 'react';

const SidebarItem = ({ icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors duration-200 border-l-4
      ${active
                ? 'bg-slate-700 text-white border-teal-400'
                : 'text-slate-300 border-transparent hover:bg-slate-800 hover:text-white'}`}
    >
        {icon}
        <span>{label}</span>
    </button>
);

export default SidebarItem;
