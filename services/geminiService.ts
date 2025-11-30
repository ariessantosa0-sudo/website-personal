import { GoogleGenAI, Type, Schema } from "@google/genai";
import { FormData, GeneratedExam } from "../types";

const apiKey = process.env.API_KEY;

// Initialize the client only if the key exists to avoid immediate errors, 
// though the app structure assumes it's there.
const ai = new GoogleGenAI({ apiKey: apiKey || 'dummy' });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Judul Lengkap Dokumen Soal" },
    metadata: {
      type: Type.OBJECT,
      properties: {
        subject: { type: Type.STRING },
        grade: { type: Type.STRING },
        duration: { type: Type.STRING, description: "Estimasi waktu pengerjaan, misal '90 Menit'" }
      }
    },
    questions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.INTEGER },
          text: { type: Type.STRING, description: "Teks soal lengkap" },
          type: { type: Type.STRING, enum: ["PG", "ESSAY"] },
          options: { 
            type: Type.ARRAY, 
            items: { type: Type.STRING },
            description: "Pilihan jawaban jika PG (A, B, C, D, E). Kosongkan jika Essay."
          },
          correctAnswer: { type: Type.STRING, description: "Kunci jawaban yang benar" },
          points: { type: Type.INTEGER, description: "Bobot nilai soal" }
        },
        required: ["id", "text", "type", "correctAnswer", "points"]
      }
    },
    grid: {
      type: Type.ARRAY,
      description: "Kisi-kisi soal",
      items: {
        type: Type.OBJECT,
        properties: {
          no: { type: Type.INTEGER, description: "Nomor soal terkait" },
          competency: { type: Type.STRING, description: "Kompetensi Dasar (KD) atau Capaian Pembelajaran (CP)" },
          material: { type: Type.STRING, description: "Lingkup Materi" },
          indicator: { type: Type.STRING, description: "Indikator Soal" },
          level: { type: Type.STRING, description: "Level Kognitif (L1/C1-C2, L2/C3, L3/C4-C6)" },
          form: { type: Type.STRING, enum: ["PG", "ESSAY"] }
        }
      }
    },
    rubric: {
      type: Type.ARRAY,
      description: "Pedoman penskoran (Rubrik)",
      items: {
        type: Type.OBJECT,
        properties: {
          criteria: { type: Type.STRING, description: "Kriteria penilaian" },
          score: { type: Type.INTEGER, description: "Skor maksimal" },
          description: { type: Type.STRING, description: "Deskripsi detail penilaian" }
        }
      }
    }
  },
  required: ["title", "metadata", "questions", "grid", "rubric"]
};

export const generateExamContent = async (formData: FormData): Promise<GeneratedExam> => {
  if (!apiKey) {
    throw new Error("API Key not found. Please check your environment configuration.");
  }

  const prompt = `
    Bertindaklah sebagai Guru Senior dan Pakar Kurikulum di Indonesia.
    Buatlah paket dokumen evaluasi pembelajaran lengkap.
    
    Spesifikasi:
    - Mata Pelajaran: ${formData.subject}
    - Kelas: ${formData.grade}
    - Materi/Topik: ${formData.topic}
    - Jenis Ujian: ${formData.examType}
    - Jumlah Soal: ${formData.questionCount}
    - Jenis Soal: ${formData.questionType}
    - Tingkat Kesulitan: ${formData.difficulty}
    
    Tugas:
    1. Buat Soal yang HOTS (Higher Order Thinking Skills) sesuai proporsi kesulitan.
    2. Buat Kunci Jawaban yang akurat.
    3. Buat Kisi-kisi (Grid) yang mencakup Kompetensi/CP, Materi, Indikator, dan Level Kognitif.
    4. Buat Pedoman Penskoran (Rubrik) yang jelas.
    
    Pastikan bahasa Indonesia yang digunakan baku, formal, dan sesuai kaidah pendidikan.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.4, // Lower temperature for more structured/factual output
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as GeneratedExam;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
