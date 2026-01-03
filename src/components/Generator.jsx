import React, { useState } from 'react';
import { AlertTriangle, Copy } from 'lucide-react';

const Generator = () => {
    const [formData, setFormData] = useState({
        name: '',
        designation: '',
        office: '',
        allegationDate: '',
        allegationType: 'বিনা অনুমতিতে অনুপস্থিতি',
        details: ''
    });

    const isMajorIssue = ['পলায়ন (Desertion)', 'দুর্নীতি (Corruption)'].includes(formData.allegationType);

    const generateText = () => {
        let text = `স্মারক নং: ......
তারিখ: ......

বিষয়: অসদাচরণের অভিযোগে কৈফিয়ত তলব/কারণ দর্শানোর নোটিশ।

জনাব ${formData.name || '[নাম]'}, ${formData.designation || '[পদবি]'}, ${formData.office || '[অফিস]'} কে জানানো যাচ্ছে যে, গত ${formData.allegationDate || '[তারিখ]'} তারিখে আপনি ${formData.details || '[ঘটনার বিবরণ]'}। 

উক্ত বিষয়টি প্রাথমিকভাবে প্রাপ্ত রেকর্ড/তথ্য অনুযায়ী "${formData.allegationType}" সংশ্লিষ্ট অনিয়ম/অসদাচরণ হিসেবে প্রতীয়মান।

এমতাবস্থায়, আপনার বিরুদ্ধে কেন বিধিমোতাবেক শাস্তিমূলক ব্যবস্থা গ্রহণ করা হবে না, তা এই পত্র প্রাপ্তির পর যৌক্তিক সময়ের মধ্যে (সাধারণত ১০ কার্যদিবস; অফিস নির্দেশনা অনুযায়ী ভিন্ন হতে পারে) নিম্নস্বাক্ষরকারীর নিকট লিখিতভাবে জানানোর নির্দেশ প্রদান করা হলো।

আপনার জবাবে আপনি ব্যক্তিগত শুনানি (Personal Hearing) চান কি না, তা উল্লেখ করবেন।

নোটিশ জারি/সার্ভের প্রমাণ (রিসিভ কপি/ডাক রশিদ/পিয়ন বই/ডেলিভারি রিপোর্ট) ফাইলে সংরক্ষণ করা হবে।

(স্বাক্ষর)
কর্তৃপক্ষ`;

        if (isMajorIssue) {
            text += `\n\n[দ্রষ্টব্য: এটি একটি প্রাথমিক নথি মাত্র; গুরুতর অভিযোগের ক্ষেত্রে কর্তৃপক্ষের নির্দেশনা অনুসরণযোগ্য।]`;
        }
        return text;
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4 bg-white p-5 rounded border shadow-sm">
                <h3 className="font-bold text-slate-700 border-b pb-2">তথ্য ইনপুট দিন</h3>

                {isMajorIssue && (
                    <div className="bg-red-50 border border-red-200 p-3 rounded flex items-start gap-2 text-sm text-red-800">
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                        <p>দ্রষ্টব্য: এটি গুরুতর অভিযোগ। এই জেনারেটর টেমপ্লেট সরাসরি প্রযোজ্য নাও হতে পারে। উর্ধ্বতন কর্তৃপক্ষের নির্দেশনা অনুযায়ী পৃথক প্রক্রিয়া অনুসরণ করুন।</p>
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-slate-600">কর্মচারীর নাম</label>
                    <input
                        type="text"
                        className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="উদাহরণ: জনাব রফিক মিয়া"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-600">পদবি</label>
                        <input
                            type="text"
                            className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none"
                            value={formData.designation}
                            onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-600">ঘটনার তারিখ</label>
                        <input
                            type="date"
                            className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none"
                            value={formData.allegationDate}
                            onChange={(e) => setFormData({ ...formData, allegationDate: e.target.value })}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600">অসদাচরণের ধরণ</label>
                    <select
                        className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none bg-white"
                        value={formData.allegationType}
                        onChange={(e) => setFormData({ ...formData, allegationType: e.target.value })}
                    >
                        <option>বিনা অনুমতিতে অনুপস্থিতি</option>
                        <option>অসদাচরণ (Misconduct)</option>
                        <option>পলায়ন (Desertion)</option>
                        <option>দুর্নীতি (Corruption)</option>
                        <option>অদক্ষতা (Inefficiency)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-600">ঘটনার সুনির্দিষ্ট বিবরণ</label>
                    <textarea
                        className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-teal-500 outline-none h-24"
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        placeholder="উদাহরণ: প্রধান সহকারীর নির্দেশ অমান্য করে অফিস ত্যাগ করেছেন..."
                    />
                </div>
            </div>

            <div className="bg-slate-50 p-5 rounded border shadow-inner flex flex-col">
                <h3 className="font-bold text-slate-700 border-b pb-2 mb-4 flex justify-between items-center">
                    <span>খসড়া প্রিভিউ (Draft)</span>
                    <span className="text-xs font-normal text-slate-500 bg-slate-200 px-2 py-1 rounded">স্বয়ংক্রিয় তৈরি</span>
                </h3>
                <div className="flex-1 bg-white p-4 border border-slate-200 rounded font-mono text-sm whitespace-pre-wrap text-slate-800">
                    {generateText()}
                </div>
                <button
                    onClick={() => navigator.clipboard.writeText(generateText())}
                    className="mt-4 bg-teal-600 text-white py-2 px-4 rounded hover:bg-teal-700 flex items-center justify-center gap-2 font-medium transition"
                >
                    <Copy className="w-4 h-4" />
                    কপি করুন (Copy)
                </button>
            </div>
        </div>
    );
};

export default Generator;
