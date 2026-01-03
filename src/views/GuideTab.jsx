import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { guideSteps } from '../data/content';

const GuideTab = () => {
    const [expandedStep, setExpandedStep] = useState(null);

    return (
        <div className="max-w-4xl mx-auto">
            <SectionHeader title="ধাপে ধাপে প্রক্রিয়া" subtitle="সঠিক আইনি পদ্ধতি অনুসরণ করুন" />
            <div className="space-y-4">
                {guideSteps.map((step) => (
                    <div key={step.id} className="border border-slate-200 rounded-lg bg-white shadow-sm overflow-hidden">
                        <button
                            onClick={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
                            className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`p-2 rounded-full ${expandedStep === step.id ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                                    {step.icon}
                                </div>
                                <h3 className={`font-bold text-left ${expandedStep === step.id ? 'text-teal-800' : 'text-slate-700'}`}>
                                    {step.title}
                                </h3>
                            </div>
                            {expandedStep === step.id ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                        </button>
                        {expandedStep === step.id && (
                            <div className="p-5 border-t bg-white">
                                {step.content}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default GuideTab;
