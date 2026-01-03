import React from 'react';
import SectionHeader from '../components/SectionHeader';

const EscalationTab = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <SectionHeader title="নোটিশ পরবর্তী কার্যক্রম (Timeline)" subtitle="শোকজ জারির পর করণীয় প্রবাহচিত্র" />

            <div className="relative border-l-2 border-slate-300 ml-4 space-y-10 my-8">
                {/* Step 1 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-teal-600 border-2 border-white"></div>
                    <h3 className="font-bold text-slate-800">১. জবাব প্রাপ্তি ও মূল্যায়ন</h3>
                    <p className="text-sm text-slate-600 mt-1">নির্ধারিত সময়ের মধ্যে জবাব পেলে তা নিরপেক্ষভাবে পড়ুন। জবাব না পেলে 'প্রাপ্তি স্বীকার' রসিদ চেক করুন।</p>
                    <div className="mt-2 text-xs bg-slate-100 p-2 rounded inline-block">
                        কাগজপত্র: জবাবের মূলকপি, খাম, অথবা পিয়ন বইয়ের স্বাক্ষর।
                    </div>
                </div>

                {/* Step 2 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600 border-2 border-white"></div>
                    <h3 className="font-bold text-slate-800">২. ব্যক্তিগত শুনানি (Personal Hearing)</h3>
                    <p className="text-sm text-slate-600 mt-1">যদি অভিযুক্ত শুনানির আবেদন করেন, তবে একটি তারিখ নির্ধারণ করে তাকে ও তার প্রতিনিধিকে (যদি থাকে) শুনুন।</p>
                    <div className="mt-2 text-xs bg-slate-100 p-2 rounded inline-block">
                        করণীয়: শুনানির সারাংশ (Summary of Hearing) লিখিতভাবে রেকর্ড করুন এবং স্বাক্ষর নিন।
                    </div>
                </div>

                {/* Step 3 */}
                <div className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-orange-600 border-2 border-white"></div>
                    <h3 className="font-bold text-slate-800">৩. সিদ্ধান্ত গ্রহণ (Decision Making)</h3>
                    <div className="mt-2 grid grid-cols-1 gap-3">
                        <div className="border p-3 rounded bg-white shadow-sm">
                            <span className="font-bold text-slate-700 block text-sm">ক) লঘুদণ্ড প্রদান</span>
                            <span className="text-xs text-slate-500">যদি আপনি ক্ষমতাপ্রাপ্ত শৃঙ্খলা-কারী/দণ্ড প্রদানকারী কর্তৃপক্ষ হন (Delegation of Powers অনুযায়ী) এবং অপরাধ লঘু হয়।</span>
                        </div>
                        <div className="border p-3 rounded bg-white shadow-sm">
                            <span className="font-bold text-slate-700 block text-sm">খ) উর্ধ্বতন কর্তৃপক্ষের নিকট প্রেরণ</span>
                            <span className="text-xs text-slate-500">যদি অপরাধ গুরুতর হয় বা আপনার শাস্তির ক্ষমতা না থাকে। সেক্ষেত্রে 'খসড়া অভিযোগনামা' সহ প্রস্তাব পাঠান।</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EscalationTab;
