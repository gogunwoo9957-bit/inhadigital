import { Home, MapPin, Plus, MessageCircle, User } from 'lucide-react';
import type { TabId } from '../types/market';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadChats: number;
}

export function BottomNav({ activeTab, onSelectTab, unreadChats }: BottomNavProps) {
  const navItems: { id: TabId; label: string; icon: typeof Home }[] = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'zones', label: '캠퍼스존', icon: MapPin },
    { id: 'sell', label: '등록', icon: Plus },
    { id: 'chat', label: '채팅', icon: MessageCircle },
    { id: 'profile', label: '프로필', icon: User },
  ];

  return (
    <nav
      aria-label="하단 내비게이션"
      className="shrink-0 h-[66px] bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-2 grid grid-cols-5 items-center z-30"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        const isSell = item.id === 'sell';

        if (isSell) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab('sell')}
              className="flex flex-col items-center justify-center min-h-[48px] group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xl"
              aria-label="물품 등록"
            >
              <div
                className={`w-10 h-7 rounded-xl flex items-center justify-center transition-transform duration-150 group-active:scale-95 ${
                  isActive
                    ? 'bg-[#0F2854] text-white shadow-sm'
                    : 'bg-[#1D5BD6] text-white shadow-sm'
                }`}
              >
                <Plus className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span
                className={`text-[10px] mt-1 font-semibold tracking-tight whitespace-nowrap ${
                  isActive ? 'text-[#0F2854]' : 'text-slate-600'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        }

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            className="relative flex flex-col items-center justify-center min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-xl transition-colors"
            aria-current={isActive ? 'page' : undefined}
          >
            <div className="relative flex items-center justify-center">
              <Icon
                className={`w-[21px] h-[21px] transition-colors ${
                  isActive
                    ? 'text-[#0F2854] stroke-[2.4]'
                    : 'text-slate-400 stroke-[1.9]'
                }`}
              />
              {item.id === 'chat' && unreadChats > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#E11D48] text-white text-[10px] font-bold flex items-center justify-center font-mono-num">
                  {unreadChats}
                </span>
              )}
            </div>
            <span
              className={`text-[10px] mt-1 tracking-tight whitespace-nowrap ${
                isActive ? 'font-bold text-[#0F2854]' : 'font-medium text-slate-500'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
