import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';
import { generateExamContent } from './services/geminiService';
import { FormData, GeneratedExam } from './types';
import { BrainCircuit, Info } from 'lucide-react';

const App: React.FC = () => {
  const [generatedData, setGeneratedData] = useState<GeneratedExam | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await generateExamContent(formData);
      setGeneratedData(result);
    } catch (err: any) {
      console.error(err);
      setError("Maaf, terjadi kesalahan saat membuat soal. Pastikan API Key valid atau coba beberapa saat lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setGeneratedData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <BrainCircuit size={24} />
              </div>
              <div>
                <span className="font-bold text-xl text-slate-900 tracking-tight">ExamGenius AI</span>
                <span className="ml-2 text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">BETA</span>
              </div>
            </div>
            <div className="flex items-center">
                <a href="https://ai.google.dev" target="_blank" rel="noreferrer" className="text-sm text-slate-500 hover:text-indigo-600 transition-colors">Powered by Gemini</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Intro Section - Hide when results are shown to save space */}
        {!generatedData && !isLoading && (
          <div className="text-center mb-10 max-w-2xl mx-auto no-print">
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
              Buat Soal Ujian Profesional <br/> <span className="text-indigo-600">Dalam Hitungan Detik</span>
            </h1>
            <p className="text-lg text-slate-600">
              Generator soal otomatis lengkap dengan Kisi-kisi, Kunci Jawaban, dan Rubrik Penilaian untuk UH, PTS, PAS, dan US.
            </p>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700 max-w-4xl mx-auto">
             <Info className="shrink-0 mt-0.5" />
             <p>{error}</p>
          </div>
        )}

        <div className="max-w-5xl mx-auto">
          {generatedData ? (
            <ResultDisplay data={generatedData} onReset={handleReset} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
               {/* Form Section */}
               <div className="lg:col-span-2">
                 <InputForm onSubmit={handleSubmit} isLoading={isLoading} />
               </div>
               
               {/* Sidebar Info */}
               <div className="hidden lg:block space-y-6">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                    <h3 className="font-bold text-slate-800 mb-3">Fitur Utama</h3>
                    <ul className="space-y-3 text-sm text-slate-600">
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                        Generate Soal PG & Essay HOTS
                      </li>
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                        Otomatis membuat Kisi-kisi (Grid)
                      </li>
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                        Rubrik Penilaian Lengkap
                      </li>
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5"></div>
                        Export Siap Cetak (PDF)
                      </li>
                    </ul>
                 </div>
                 
                 <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
                    <h3 className="font-bold text-indigo-900 mb-2">Tips Prompt</h3>
                    <p className="text-sm text-indigo-800 leading-relaxed">
                      Untuk hasil terbaik, berikan topik materi yang spesifik. Misalnya, alih-alih hanya "Fisika", gunakan "Hukum Newton tentang Gerak dan Penerapannya".
                    </p>
                 </div>
               </div>
            </div>
          )}
        </div>
      </main>
      
      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-slate-200 text-center text-slate-500 text-sm no-print">
        <p>&copy; {new Date().getFullYear()} ExamGenius AI. Dibuat untuk Guru Indonesia.</p>
      </footer>
    </div>
  );
};

export default App;
