'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';
import { createEntry } from '../lib/api';

const schema = z.object({
  date: z.string().nonempty(),
  project: z.string().nonempty(),
  hours: z.number().min(0.1),
  description: z.string().nonempty(),
});

type FormData = z.infer<typeof schema>;

export default function TimeEntryForm({ onSuccess }: { onSuccess: () => void }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });
  
  const [apiError, setApiError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: any) => {
    try {
      setApiError(null);
      setIsLoading(true);
      await createEntry(data);
      reset();
      onSuccess();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to save entry';
      setApiError(message);
      console.error('Error saving entry:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg shadow-md border border-blue-100">
      <h2 className="text-xl font-bold text-gray-800 mb-6">📝 Add Time Entry</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {apiError && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-2">
            <span className="text-xl">⚠️</span>
            <span>{apiError}</span>
          </div>
        )}
        
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Date</label>
          <input 
            type="date" 
            {...register('date')} 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900"
          />
          {errors.date && <span className="text-red-500 text-sm">❌ {errors.date.message}</span>}
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Project</label>
          <select 
            {...register('project')} 
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white text-gray-900"
          >
            <option value="">Select project</option>
            <option value="Viso Internal">Viso Internal</option>
            <option value="Client A">Client A</option>
            <option value="Client B">Client B</option>
            <option value="Personal Development">Personal Development</option>
          </select>
          {errors.project && <span className="text-red-500 text-sm">❌ {errors.project.message}</span>}
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Hours</label>
          <input 
            type="number" 
            step="0.1" 
            {...register('hours', { valueAsNumber: true })} 
            placeholder="e.g., 8.5" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-gray-900"
          />
          {errors.hours && <span className="text-red-500 text-sm">❌ {errors.hours.message}</span>}
        </div>
        
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">Description</label>
          <textarea 
            {...register('description')} 
            placeholder="What did you work on?" 
            required 
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none text-gray-900"
          />
          {errors.description && <span className="text-red-500 text-sm">❌ {errors.description.message}</span>}
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading} 
          className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
        >
          {isLoading ? '⏳ Saving...' : '✓ Save Entry'}
        </button>
      </form>
    </div>
  );
}
