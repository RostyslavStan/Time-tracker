'use client';
import { useState } from 'react';
import TimeEntryForm from '../components/TimeEntryForm';
import EntryList from '../components/EntryList';

export default function Home() {
  const [reload, setReload] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="max-w-2xl mx-auto p-6 md:p-8">
        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">⏱️ Time Tracker</h1>
          <p className="text-gray-600 text-lg">Track your work hours and projects efficiently</p>
        </div>

        <div className="space-y-8">
          <TimeEntryForm onSuccess={() => setReload((r) => r + 1)} />
          <div className="border-t-2 border-gray-200 my-4"></div>
          <EntryList key={reload} />
        </div>
      </div>
    </div>
  );
}
