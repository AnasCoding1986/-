import React, { useState } from 'react';
import { ChevronDown, ChevronUp, AlertTriangle, Copy } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { templates } from '../data/content';

const TemplatesTab = () => {
    const [expandedTemplate, setExpandedTemplate] = useState(null);

    return (
        <div className="max-w-4xl mx-auto">
            <SectionHeader title="নমুনা পত্র (Templates)" subtitle="প্রয়োজনে কপি করে ব্যবহার করুন" />
            <div className="space-y-4">
                {templates.map((t) => (
                    <div key={t.id} className="border border-slate-200 rounded bg-white shadow-sm">
                        <div
                            onClick={() => setExpandedTemplate(expandedTemplate === t.id ? null : t.id)}
                            className="p-4 cursor-pointer flex justify-between items-center hover:bg-slate-50"
                        >
                            <div>
                                <h3 className="font-bold text-slate-700">{t.title}</h3>
                                <p className="text-xs text-slate-500 mt-1">{t.usage}</p>
                            </div>
                            {expandedTemplate === t.id ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                        </div>

                        {expandedTemplate === t.id && (
                            <div className="border-t border-slate-100">
                                <div className="bg-red-50 px-4 py-2 text-xs text-red-700 border-b border-red-100 flex gap-2 items-center">
                                    <AlertTriangle className="w-3 h-3" />
                                    <span>ব্যবহার করবেন না: {t.restriction}</span>
                                </div>
                                <div className="p-4 bg-slate-50 font-mono text-sm whitespace-pre-wrap text-slate-800">
                                    {t.content}
                                </div>
                                <div className="p-2 bg-white border-t flex justify-end">
                                    <button
                                        onClick={() => navigator.clipboard.writeText(t.content)}
                                        className="text-xs flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded text-slate-700 font-medium"
                                    >
                                        <Copy className="w-3 h-3" /> কপি করুন
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TemplatesTab;
