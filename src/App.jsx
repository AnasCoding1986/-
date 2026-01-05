import React, { useState } from 'react';
import {
  Book,
  FileText,
  Home,
  Menu,
  X,
  Shield,
  Briefcase,
  ClipboardList,
  ArrowRight
} from 'lucide-react';
import SidebarItem from './components/SidebarItem';
import HomeTab from './views/HomeTab';
import GuideTab from './views/GuideTab';
import EscalationTab from './views/EscalationTab';
import TemplatesTab from './views/TemplatesTab';
import ChecklistsTab from './views/ChecklistsTab';
import SafetyTab from './views/SafetyTab';
import Generator from './components/Generator';
import SectionHeader from './components/SectionHeader';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab setActiveTab={setActiveTab} />;
      case 'guide':
        return <GuideTab />;
      case 'generator':
        return (
          <div className="max-w-5xl mx-auto">
            <SectionHeader title="শোকজ নোটিশ জেনারেটর" subtitle="তথ্য ইনপুট দিয়ে স্বয়ংক্রিয় ড্রাফট তৈরি করুন" />
            <div className="bg-blue-50 border border-blue-200 p-4 rounded mb-6 text-sm text-blue-800">
              <strong>দ্রষ্টব্য:</strong> এটি কেবল একটি খসড়া (Draft)। প্রিন্ট করার আগে অনুগ্রহ করে ভাষা ও তথ্য যাচাই করে নিন। এই নোটিশ কোনো শাস্তি নয়, এটি আত্মপক্ষ সমর্থনের সুযোগ মাত্র।
            </div>
            <Generator />
          </div>
        );
      case 'escalation':
        return <EscalationTab />;
      case 'templates':
        return <TemplatesTab />;
      case 'checklists':
        return <ChecklistsTab />;
      case 'safety':
        return <SafetyTab />;
      default: return null;
    }
  };

  return (
    <div className="flex h-screen bg-slate-100 font-sans text-slate-900">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900 bg-opacity-50 z-20 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out shadow-2xl flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-700 bg-slate-800">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">Discipline BD</h1>
              <p className="text-xs text-slate-400 mt-1">For Supervising Officers</p>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden text-slate-400 hover:text-white">
              <X />
            </button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 space-y-6">

          <div>
            <div className="px-6 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Home</div>
            <SidebarItem
              icon={<Home size={18} />}
              label="ড্যাশবোর্ড (Dashboard)"
              active={activeTab === 'home'}
              onClick={() => { setActiveTab('home'); setIsSidebarOpen(false); }}
            />
          </div>

          <div>
            <div className="px-6 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Process</div>
            <SidebarItem
              icon={<Book size={18} />}
              label="ধাপে ধাপে গাইড"
              active={activeTab === 'guide'}
              onClick={() => { setActiveTab('guide'); setIsSidebarOpen(false); }}
            />
            <SidebarItem
              icon={<FileText size={18} />}
              label="শোকজ জেনারেটর"
              active={activeTab === 'generator'}
              onClick={() => { setActiveTab('generator'); setIsSidebarOpen(false); }}
            />
            <SidebarItem
              icon={<ArrowRight size={18} />}
              label="শোকজের পরবর্তী ধাপ"
              active={activeTab === 'escalation'}
              onClick={() => { setActiveTab('escalation'); setIsSidebarOpen(false); }}
            />
          </div>

          <div>
            <div className="px-6 mb-2 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions & Resources</div>
            <SidebarItem
              icon={<FileText size={18} />}
              label="নমুনা পত্র (Templates)"
              active={activeTab === 'templates'}
              onClick={() => { setActiveTab('templates'); setIsSidebarOpen(false); }}
            />
            <SidebarItem
              icon={<ClipboardList size={18} />}
              label="প্রমাণ চেকলিস্ট"
              active={activeTab === 'checklists'}
              onClick={() => { setActiveTab('checklists'); setIsSidebarOpen(false); }}
            />
            <SidebarItem
              icon={<Shield size={18} />}
              label="সতর্কতা ও বিধি"
              active={activeTab === 'safety'}
              onClick={() => { setActiveTab('safety'); setIsSidebarOpen(false); }}
            />
          </div>

        </nav>

        <div className="p-4 bg-slate-800 text-xs text-slate-400 border-t border-slate-700 text-center">
          <p>Government Servants (Discipline & Appeal) Rules, 2018</p>
          <p className="mt-2 text-slate-500">Designed & Developed by</p>
          <p className="font-medium text-slate-300">Azizul Rabby Chowdhury (Anas)</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden bg-slate-50">
        {/* Mobile Header */}
        <header className="bg-white shadow-sm p-4 flex items-center justify-between lg:hidden z-10 border-b">
          <h2 className="font-bold text-slate-700">Discipline Rules 2018</h2>
          <button onClick={toggleSidebar} className="text-slate-600 p-2 rounded hover:bg-slate-100">
            <Menu size={24} />
          </button>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
