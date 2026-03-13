import { useState } from 'react';
import { MapPin, Calendar, Plus } from 'lucide-react';

const MOCK_PHOTOS = [
  { id: 1, url: 'https://picsum.photos/seed/couple1/400/500', date: '2026-03-10', location: '杭州西湖', desc: '第一次一起看日落' },
  { id: 2, url: 'https://picsum.photos/seed/couple2/400/300', date: '2026-02-14', location: '上海迪士尼', desc: '情人节快乐！' },
  { id: 3, url: 'https://picsum.photos/seed/couple3/400/400', date: '2026-01-01', location: '家里', desc: '新年第一顿饭' },
  { id: 4, url: 'https://picsum.photos/seed/couple4/300/400', date: '2025-12-25', location: '北京三里屯', desc: '圣诞节的雪' },
];

export default function PhotosTab() {
  const [viewMode, setViewMode] = useState<'timeline' | 'map'>('timeline');

  return (
    <div className="p-6 pb-32">
      {/* View Toggle */}
      <div className="flex justify-center mb-8">
        <div className="bg-morandi-surface rounded-full p-1 shadow-sm flex items-center">
          <button 
            onClick={() => setViewMode('timeline')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              viewMode === 'timeline' ? 'bg-morandi-primary text-white' : 'text-morandi-text-light'
            }`}
          >
            时间轴
          </button>
          <button 
            onClick={() => setViewMode('map')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              viewMode === 'map' ? 'bg-morandi-primary text-white' : 'text-morandi-text-light'
            }`}
          >
            地图足迹
          </button>
        </div>
      </div>

      {/* Timeline View */}
      {viewMode === 'timeline' && (
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-4 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-morandi-border before:to-transparent">
          {MOCK_PHOTOS.map((photo, index) => (
            <div key={photo.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              {/* Icon */}
              <div className="flex items-center justify-center w-8 h-8 rounded-full border-4 border-morandi-bg bg-morandi-surface text-morandi-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Heart size={14} />
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2rem)] bg-morandi-surface p-3 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="relative overflow-hidden rounded-xl aspect-[4/3] mb-3">
                  <img 
                    src={photo.url} 
                    alt={photo.desc} 
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-morandi-text-light mb-1">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {photo.date}</span>
                  <span className="flex items-center gap-1"><MapPin size={12} /> {photo.location}</span>
                </div>
                <p className="text-sm font-medium text-morandi-text-dark">{photo.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Map View Placeholder */}
      {viewMode === 'map' && (
        <div className="h-64 bg-morandi-surface rounded-3xl shadow-sm flex flex-col items-center justify-center text-morandi-text-light border border-morandi-border/50 border-dashed">
          <MapPin size={32} className="mb-2 text-morandi-tertiary opacity-50" />
          <p className="text-sm">地图足迹功能开发中...</p>
        </div>
      )}

      {/* FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-morandi-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform active:scale-95 z-20">
        <Plus size={24} />
      </button>
    </div>
  );
}

function Heart({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}
