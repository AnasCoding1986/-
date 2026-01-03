import React from 'react';
import { CheckCircle } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { evidenceChecklists } from '../data/content';

const ChecklistsTab = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <SectionHeader title="প্রমাণ চেকলিস্ট (Evidence)" subtitle="অভিযোগ গঠনের পূর্বে নিম্নোক্ত প্রমাণাদি নিশ্চিত করুন" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {evidenceChecklists.map((list, idx) => (
                    <div key={idx} className="bg-white p-5 rounded border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-700 mb-3 border-b pb-2">{list.type}</h3>
                        <ul className="space-y-2">
                            {list.items.map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                                    <CheckCircle className="w-4 h-4 text-teal-500 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChecklistsTab;
