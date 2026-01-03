import React from 'react';
import { AlertTriangle, FileText, ArrowRight } from 'lucide-react';

const HomeTab = ({ setActiveTab }) => {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white border-l-4 border-teal-600 rounded shadow-sm p-6 mb-8">
                <h1 className="text-2xl font-bold text-slate-800 mb-2">Discipline & Appeal Guide</h1>
                <p className="text-slate-600">সরকারি কর্মচারী (শৃঙ্খলা ও আপিল) বিধিমালা, ২০১৮ অনুযায়ী মাঠ পর্যায়ের কর্মকর্তাদের জন্য সহায়িকা।</p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded p-4 mb-8 flex gap-3">
                <AlertTriangle className="w-6 h-6 text-orange-600 shrink-0" />
                <div>
                    <h3 className="font-bold text-orange-800">সীমাবদ্ধতা ও স্কোপ (Scope)</h3>
                    <p className="text-sm text-orange-700 mt-1">
                        এই নির্দেশিকাটি মূলত <strong>লঘু অপরাধ ও সাধারণ শৃঙ্খলা ভঙ্গের</strong> ক্ষেত্রে প্রযোজ্য। গুরুতর অপরাধ (যেমন: দুর্নীতি, ফৌজদারি মামলা, যৌন হয়রানি, বা পলায়ন) এর ক্ষেত্রে উচ্চতর কর্তৃপক্ষের নির্দেশনা ও বিস্তারিত তদন্ত প্রক্রিয়া অনুসরণ বাঞ্ছনীয়।
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div onClick={() => setActiveTab('generator')} className="cursor-pointer bg-white p-6 rounded shadow-sm border border-slate-200 hover:border-teal-500 transition group">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-3 bg-teal-100 rounded-full text-teal-700 group-hover:bg-teal-200">
                            <FileText className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">নোটিশ জেনারেটর</h3>
                    </div>
                    <p className="text-slate-600 text-sm">দ্রুততম সময়ে নির্ভুল শোকজ নোটিশের খসড়া তৈরি করুন।</p>
                </div>

                <div onClick={() => setActiveTab('escalation')} className="cursor-pointer bg-white p-6 rounded shadow-sm border border-slate-200 hover:border-teal-500 transition group">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-3 bg-indigo-100 rounded-full text-indigo-700 group-hover:bg-indigo-200">
                            <ArrowRight className="w-6 h-6" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">শোকজের পরবর্তী ধাপ</h3>
                    </div>
                    <p className="text-slate-600 text-sm">নোটিশ জারির পর কী করবেন? শাস্তি নাকি বিভাগীয় মামলা?</p>
                </div>
            </div>
        </div>
    );
};

export default HomeTab;
