import { Clock } from 'lucide-react';
import { OPENING_HOURS, getOpenStatus } from '../data/menuData';

export default function OpeningHoursCard() {
  const { isOpen, todaySchedule } = getOpenStatus();

  return (
    <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#EADFD2] space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Clock className="w-5 h-5 text-[#C86D3B]" />
          <h3 className="font-display text-2xl font-bold text-[#231B15]">Opening Hours</h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            isOpen ? 'bg-[#EAF3EA] text-[#2F6332]' : 'bg-[#FBEAE8] text-[#A13328]'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              isOpen ? 'bg-[#2F6332] animate-pulse' : 'bg-[#A13328]'
            }`}
          />
          {isOpen ? 'Open now' : 'Closed'}
        </span>
      </div>

      <ul className="divide-y divide-[#F1E9DF] text-sm">
        {OPENING_HOURS.map((row) => {
          const isToday = row.day === todaySchedule.day;
          return (
            <li
              key={row.day}
              className={`py-2.5 flex items-center justify-between ${
                isToday ? 'font-semibold text-[#231B15]' : 'text-[#6B5D50]'
              }`}
            >
              <span>
                {row.day}
                {isToday && (
                  <span className="ml-2 text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C86D3B]/15 text-[#C86D3B]">
                    Today
                  </span>
                )}
              </span>
              <span>
                {row.open} – {row.close}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
