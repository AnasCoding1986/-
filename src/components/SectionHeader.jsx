import React from 'react';

const SectionHeader = ({ title, subtitle }) => (
    <div className="mb-6 border-b border-slate-200 pb-3">
        <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
        {subtitle && <p className="text-slate-500 text-sm mt-1">{subtitle}</p>}
    </div>
);

export default SectionHeader;
