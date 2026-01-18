'use client';
import { useEffect, useState } from 'react';
import { fetchEntries } from '../lib/api';

type Entry = {
  id: number;
  date: string;
  project: string;
  hours: number;
  description: string;
};

export default function EntryList() {
  const [entries, setEntries] = useState<Entry[]>([]);

  const load = async () => {
    const data = await fetchEntries();
    setEntries(data);
  };

  useEffect(() => {
    load();
  }, []);

  const grouped = entries.reduce<Record<string, Entry[]>>((acc, e) => {
    const date = e.date.split('T')[0];
    if (!acc[date]) acc[date] = [];
    acc[date].push(e);
    return acc;
  }, {});

  const grandTotal = entries.reduce((sum, e) => sum + e.hours, 0);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-lg shadow-md">
        <p className="text-sm font-semibold opacity-90">📊 Total Hours Tracked</p>
        <p className="text-5xl font-bold mt-2">{grandTotal.toFixed(1)}h</p>
      </div>

      <div className="space-y-4">
        {Object.entries(grouped)
          .sort(([dateA], [dateB]) => dateB.localeCompare(dateA))
          .map(([date, items]) => {
            const dayTotal = items.reduce((s, i) => s + i.hours, 0);
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('en-US', { 
              weekday: 'short', 
              year: 'numeric', 
              month: 'short', 
              day: 'numeric' 
            });
            
            return (
              <div key={date} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="bg-gradient-to-r from-indigo-50 to-blue-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-gray-800 text-lg">📅 {formattedDate}</h3>
                    <span className="bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {dayTotal.toFixed(1)}h
                    </span>
                  </div>
                </div>
                <ul className="divide-y divide-gray-200">
                  {items.map((e) => (
                    <li key={e.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-800 flex items-center gap-2">
                            <span>🎯</span> {e.project}
                          </p>
                          <p className="text-gray-600 text-sm mt-1">💬 {e.description}</p>
                        </div>
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-lg text-sm font-semibold whitespace-nowrap">
                          ⏱️ {e.hours}h
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
      </div>
      
      {entries.length === 0 && (
        <div className="bg-gray-50 rounded-lg p-12 text-center border-2 border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">📝 No entries yet. Add one to get started!</p>
        </div>
      )}
    </div>
  );
}
