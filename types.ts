export enum ExamType {
  LATIHAN = "Latihan Soal",
  UH = "Ulangan Harian (UH)",
  PTS = "Penilaian Tengah Semester (PTS/STS)",
  PAS = "Penilaian Akhir Semester (PAS/PSAS)",
  PAT = "Penilaian Akhir Tahun (PAT/PSAT)",
  US = "Ujian Sekolah"
}

export enum QuestionType {
  PG = "Pilihan Ganda",
  ESSAY = "Uraian / Essay",
  MIXED = "Campuran (PG + Essay)"
}

export interface FormData {
  subject: string;
  grade: string;
  topic: string;
  examType: ExamType;
  questionCount: number;
  questionType: QuestionType;
  difficulty: "Easy" | "Medium" | "Hard" | "Mixed";
}

export interface Question {
  id: number;
  text: string;
  type: "PG" | "ESSAY";
  options?: string[]; // For PG
  correctAnswer: string;
  points: number;
}

export interface GridItem {
  no: number;
  competency: string; // Kompetensi Dasar / CP
  material: string;
  indicator: string;
  level: string; // C1-C6
  form: "PG" | "ESSAY";
}

export interface RubricItem {
  criteria: string;
  score: number;
  description: string;
}

export interface GeneratedExam {
  title: string;
  metadata: {
    subject: string;
    grade: string;
    duration: string;
  };
  questions: Question[];
  grid: GridItem[]; // Kisi-kisi
  rubric: RubricItem[];
}
