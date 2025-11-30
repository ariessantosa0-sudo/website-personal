import React, { useState } from 'react';
import { FormData, ExamType, QuestionType } from '../types';
import { BookOpen, GraduationCap, Layers, FileText, Settings, Loader2 } from 'lucide-react';

interface InputFormProps {
  onSubmit: (data: FormData) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<FormData>({
    subject: '',
    grade: '',
    topic: '',
    examType: ExamType.UH,
    questionCount: 10,
    questionType: QuestionType.PG,
    difficulty: 'Mixed'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6 border-b border-slate-100 pb-4">
        <div className="p-3 bg-indigo-100 text-indigo-600 rounded-lg">
          <Settings size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Konfigurasi Soal</h2>
          <p className="text-slate-500 text-sm">Isi detail kebutuhan evaluasi Anda</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <BookOpen size={16} /> Mata Pelajaran
            </label>
            <input
              required
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Contoh: Matematika, Bahasa Indonesia"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            />
          </div>
          
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <GraduationCap size={16} /> Kelas / Fase
            </label>
            <input
              required
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              placeholder="Contoh: X SMA, 9 SMP"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            />
          </div>
        </div>

        {/* Topic Area */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <Layers size={16} /> Materi / Topik Spesifik
          </label>
          <textarea
            required
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            placeholder="Contoh: Hukum Newton, Persamaan Kuadrat, Teks Eksplanasi..."
            rows={2}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <FileText size={16} /> Jenis Evaluasi
            </label>
            <select
              name="examType"
              value={formData.examType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            >
              {Object.values(ExamType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Jumlah Soal</label>
            <input
              type="number"
              min="1"
              max="50"
              name="questionCount"
              value={formData.questionCount}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Row 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Format Soal</label>
            <select
              name="questionType"
              value={formData.questionType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            >
              {Object.values(QuestionType).map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Tingkat Kesulitan</label>
            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
            >
              <option value="Easy">Mudah</option>
              <option value="Medium">Sedang</option>
              <option value="Hard">Sukar (HOTS)</option>
              <option value="Mixed">Campuran (Proporsional)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 px-6 rounded-lg text-white font-semibold shadow-md transition-all flex items-center justify-center gap-2
            ${isLoading 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg active:transform active:scale-[0.98]'
            }`}
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" /> Sedang Membuat Soal...
            </>
          ) : (
            'Generate Paket Soal Otomatis'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;
