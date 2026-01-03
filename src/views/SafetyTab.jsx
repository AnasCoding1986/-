import React from 'react';
import { Shield, Clock, Briefcase } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';

const SafetyTab = () => {
    return (
        <div className="max-w-4xl mx-auto">
            <SectionHeader title="সতর্কতা ও বিধি" subtitle="Do's and Don'ts" />
            <div className="bg-white rounded border border-slate-200 p-6 shadow-sm space-y-6">
                <div>
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                        <Shield className="w-5 h-5 text-teal-600" />
                        প্রাকৃতিক ন্যায়বিচার (Natural Justice)
                    </h3>
                    <p className="text-slate-600 text-sm">
                        কোনো কর্মচারীকে আত্মপক্ষ সমর্থনের সুযোগ না দিয়ে (শোকজ ও শুনানি ব্যতীত) কোনো শাস্তি প্রদান করা যাবে না। এটি সংবিধান ও বিধিমালার মৌলিক শর্ত।
                    </p>
                </div>

                <div className="border-t pt-4">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                        <Clock className="w-5 h-5 text-indigo-600" />
                        সময়সীমা (Timeframe)
                    </h3>
                    <ul className="list-disc pl-8 text-sm text-slate-600 space-y-1">
                        <li>শোকজের জবাব: সাধারণত ১০ কার্যদিবস।</li>
                        <li>বিভাগীয় তদন্ত: বিভাগীয় তদন্তের সময়সীমা কর্তৃপক্ষ/অফিস নির্দেশনা অনুযায়ী নির্ধারিত হয়। অযৌক্তিক বিলম্ব এড়িয়ে বাস্তবসম্মত timeline সেট করা উচিত; প্রয়োজনে কর্তৃপক্ষ সময় বৃদ্ধি করতে পারেন।</li>
                        <li>আপিল দায়ের: শাস্তি আরোপের আদেশ প্রাপ্তির ৩ মাসের মধ্যে।</li>
                    </ul>
                </div>

                <div className="border-t pt-4">
                    <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-2">
                        <Briefcase className="w-5 h-5 text-red-600" />
                        সাময়িক বরখাস্ত (Suspension)
                    </h3>
                    <div className="bg-red-50 p-3 rounded text-sm text-red-800">
                        সাময়িক বরখাস্ত কোনো শাস্তি নয়; এটি প্রশাসনিক পদক্ষেপ। এ সময়ে কর্মচারী প্রযোজ্য বিধি/সরকারি আদেশ অনুযায়ী subsistence allowance/প্রযোজ্য ভাতা প্রাপ্য হবেন। ভাতা, হার ও শর্তাবলি পদ/শ্রেণি ও প্রযোজ্য সরকারি আদেশভেদে ভিন্ন হতে পারে এবং পরবর্তীতে চূড়ান্ত সিদ্ধান্ত অনুযায়ী সমন্বয় হতে পারে।
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SafetyTab;
