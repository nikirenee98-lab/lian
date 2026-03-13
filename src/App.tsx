import { useState, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, MessageCircleHeart, Image as ImageIcon, User } from 'lucide-react';
import LedgerTab from './components/LedgerTab';
import ChatTab from './components/ChatTab';
import PhotosTab from './components/PhotosTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('ledger');

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-morandi-bg overflow-hidden shadow-2xl relative">
      {/* Header */}
      <header className="px-6 pt-12 pb-4 bg-morandi-surface rounded-b-3xl shadow-sm z-10 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-morandi-text-dark">心动记账</h1>
          <p className="text-xs text-morandi-text-light mt-1">Our shared space</p>
        </div>
        <div className="flex -space-x-3">
          <img src="https://picsum.photos/seed/boy/100/100" alt="Boy" className="w-10 h-10 rounded-full border-2 border-morandi-surface object-cover" referrerPolicy="no-referrer" />
          <img src="https://picsum.photos/seed/girl/100/100" alt="Girl" className="w-10 h-10 rounded-full border-2 border-morandi-surface object-cover" referrerPolicy="no-referrer" />
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto overflow-x-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === 'ledger' && <LedgerTab />}
            {activeTab === 'chat' && <ChatTab />}
            {activeTab === 'photos' && <PhotosTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="bg-morandi-surface px-6 py-4 rounded-t-3xl shadow-[0_-4px_20px_rgba(0,0,0,0.03)] z-10">
        <ul className="flex justify-between items-center">
          <NavItem icon={<Wallet />} label="账本" isActive={activeTab === 'ledger'} onClick={() => setActiveTab('ledger')} />
          <NavItem icon={<MessageCircleHeart />} label="悄悄话" isActive={activeTab === 'chat'} onClick={() => setActiveTab('chat')} />
          <NavItem icon={<ImageIcon />} label="时光机" isActive={activeTab === 'photos'} onClick={() => setActiveTab('photos')} />
        </ul>
      </nav>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <li className="flex-1">
      <button
        onClick={onClick}
        className={`w-full flex flex-col items-center justify-center gap-1 transition-colors duration-200 ${
          isActive ? 'text-morandi-primary' : 'text-morandi-text-light hover:text-morandi-text-dark'
        }`}
      >
        <div className={`p-2 rounded-2xl transition-all duration-300 ${isActive ? 'bg-morandi-primary/10 scale-110' : 'scale-100'}`}>
          {icon}
        </div>
        <span className="text-[10px] font-medium">{label}</span>
      </button>
    </li>
  );
}
