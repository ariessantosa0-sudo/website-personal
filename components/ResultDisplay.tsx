import React, { useState } from 'react';
import { GeneratedExam } from '../types';
import { Printer, CheckCircle, Grid, FileText, ListChecks } from 'lucide-react';

interface ResultDisplayProps {
  data: GeneratedExam;
  onReset: () => void;
}

type Tab = 'questions' | 'grid' | 'answers' | 'rubric';

const ResultDisplay: React.FC<ResultDisplayProps> = ({ data, onReset }) => {
  const [activeTab, setActiveTab] = useState<Tab>('questions');

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden min-h-[600px] flex flex-col">
      {/* Header */}
      <div className="p-6 bg-slate-50 border-b border-slate-200 flex justify-between items-start md:items-center flex-col md:flex-row gap-4 no-print">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">{data.title}</h2>
          <div className="flex gap-4 text-sm text-slate-600 mt-1">
            <span>{data.metadata.subject}</span>
            <span>•</span>
            <span>{data.metadata.grade}</span>
            <span>•</span>
            <span>{data.metadata.duration}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={onReset}
            className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg transition-colors font-medium text-sm"
          >
            Buat Baru
          </button>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm shadow-sm"
          >
            <Printer size={16} /> Cetak / PDF
          </button>
        </div>
      </div>

      {/* Navigation Tabs (Hidden on Print) */}
      <div className="flex border-b border-slate-200 overflow-x-auto no-print">
        <TabButton 
          active={activeTab === 'questions'} 
          onClick={() => setActiveTab('questions')} 
          icon={<FileText size={18} />} 
          label="Naskah Soal" 
        />
        <TabButton 
          active={activeTab === 'grid'} 
          onClick={() => setActiveTab('grid')} 
          icon={<Grid size={18} />} 
          label="Kisi-kisi" 
        />
        <TabButton 
          active={activeTab === 'answers'} 
          onClick={() => setActiveTab('answers')} 
          icon={<CheckCircle size={18} />} 
          label="Kunci Jawaban" 
        />
        <TabButton 
          active={activeTab === 'rubric'} 
          onClick={() => setActiveTab('rubric')} 
          icon={<ListChecks size={18} />} 
          label="Rubrik Penilaian" 
        />
      </div>

      {/* Content Area */}
      <div className="p-8 flex-1 overflow-y-auto bg-white print:p-0 print:overflow-visible">
        
        {/* Exam Header for Print Only */}
        <div className="hidden print-only mb-8 text-center border-b-2 border-black pb-4">
            <h1 className="text-xl font-bold uppercase">{data.title}</h1>
            <p>Mata Pelajaran: {data.metadata.subject} | Kelas: {data.metadata.grade} | Waktu: {data.metadata.duration}</p>
        </div>

        {/* QUESTIONS VIEW */}
        <div className={`${activeTab === 'questions' ? 'block' : 'hidden'} print:block`}>
          <h3 className="text-lg font-bold mb-4 print:hidden text-slate-800 border-b pb-2">Naskah Soal</h3>
          <div className="space-y-6">
            {data.questions.map((q) => (
              <div key={q.id} className="break-inside-avoid">
                <div className="flex gap-2">
                  <span className="font-bold min-w-[24px]">{q.id}.</span>
                  <div className="flex-1">
                    <p className="mb-2 text-slate-900">{q.text}</p>
                    {q.type === 'PG' && q.options && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 ml-1">
                        {q.options.map((opt, idx) => (
                           <div key={idx} className="flex items-start gap-2">
                             <span className="font-medium text-slate-600">{String.fromCharCode(65 + idx)}.</span>
                             <span>{opt}</span>
                           </div>
                        ))}
                      </div>
                    )}
                    {q.type === 'ESSAY' && (
                        <div className="mt-4 border-b border-dotted border-slate-300 h-16 w-full"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GRID (KISI-KISI) VIEW */}
        <div className={`${activeTab === 'grid' ? 'block' : 'hidden'} print:block print:page-break`}>
          <div className="print-only mt-8 mb-4 font-bold text-center border-t-2 border-black pt-4">KISI-KISI SOAL</div>
          <h3 className="text-lg font-bold mb-4 print:hidden text-slate-800 border-b pb-2">Kisi-kisi Penulisan Soal</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse border border-slate-300">
              <thead className="bg-slate-100 text-slate-700 font-bold">
                <tr>
                  <th className="border border-slate-300 px-4 py-2 w-12 text-center">No</th>
                  <th className="border border-slate-300 px-4 py-2">Kompetensi Dasar / CP</th>
                  <th className="border border-slate-300 px-4 py-2">Materi</th>
                  <th className="border border-slate-300 px-4 py-2">Indikator Soal</th>
                  <th className="border border-slate-300 px-4 py-2 w-24 text-center">Level</th>
                  <th className="border border-slate-300 px-4 py-2 w-20 text-center">Bentuk</th>
                </tr>
              </thead>
              <tbody>
                {data.grid.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="border border-slate-300 px-4 py-2 text-center">{item.no}</td>
                    <td className="border border-slate-300 px-4 py-2">{item.competency}</td>
                    <td className="border border-slate-300 px-4 py-2">{item.material}</td>
                    <td className="border border-slate-300 px-4 py-2">{item.indicator}</td>
                    <td className="border border-slate-300 px-4 py-2 text-center">{item.level}</td>
                    <td className="border border-slate-300 px-4 py-2 text-center">{item.form}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ANSWERS VIEW */}
        <div className={`${activeTab === 'answers' ? 'block' : 'hidden'} print:block print:page-break`}>
           <div className="print-only mt-8 mb-4 font-bold text-center border-t-2 border-black pt-4">KUNCI JAWABAN</div>
          <h3 className="text-lg font-bold mb-4 print:hidden text-slate-800 border-b pb-2">Kunci Jawaban</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
              <h4 className="font-bold text-green-800 mb-3">Pilihan Ganda</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {data.questions.filter(q => q.type === 'PG').map(q => (
                  <div key={q.id} className="flex justify-between border-b border-green-200 pb-1">
                    <span>No. {q.id}</span>
                    <span className="font-bold">{q.correctAnswer}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
              <h4 className="font-bold text-blue-800 mb-3">Uraian / Essay</h4>
              <div className="space-y-4 text-sm">
                 {data.questions.filter(q => q.type === 'ESSAY').map(q => (
                  <div key={q.id}>
                    <span className="font-bold block text-blue-900 mb-1">No. {q.id}</span>
                    <p className="text-slate-700">{q.correctAnswer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RUBRIC VIEW */}
        <div className={`${activeTab === 'rubric' ? 'block' : 'hidden'} print:block print:page-break`}>
          <div className="print-only mt-8 mb-4 font-bold text-center border-t-2 border-black pt-4">RUBRIK PENILAIAN</div>
          <h3 className="text-lg font-bold mb-4 print:hidden text-slate-800 border-b pb-2">Rubrik & Pedoman Penilaian</h3>
          
          <div className="space-y-4">
            <div className="border border-slate-200 rounded-lg overflow-hidden">
               <table className="w-full text-sm text-left">
                 <thead className="bg-slate-100 text-slate-700 font-bold">
                   <tr>
                     <th className="px-4 py-3 border-b">Kriteria Penilaian</th>
                     <th className="px-4 py-3 border-b">Deskripsi</th>
                     <th className="px-4 py-3 border-b w-24 text-center">Max Skor</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-200">
                    {data.rubric.map((item, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-3 font-medium align-top">{item.criteria}</td>
                        <td className="px-4 py-3 align-top">{item.description}</td>
                        <td className="px-4 py-3 text-center align-top font-bold">{item.score}</td>
                      </tr>
                    ))}
                 </tbody>
               </table>
            </div>

            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200 text-sm">
              <p className="font-bold mb-2">Rumus Nilai Akhir:</p>
              <p className="font-mono bg-white p-2 inline-block rounded border border-slate-300">
                Nilai = (Total Skor Perolehan / Total Skor Maksimal) x 100
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 whitespace-nowrap
      ${active 
        ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
        : 'border-transparent text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
      }`}
  >
    {icon}
    {label}
  </button>
);

export default ResultDisplay;
