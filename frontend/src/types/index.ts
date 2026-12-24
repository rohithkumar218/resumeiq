export interface User {
  id: number;
  full_name: string;
  email: string;
  created_at: string;
}

export interface ResumeRecord {
  id: number;
  file_name: string;
  extracted_text: string;
  word_count: number;
  created_at: string;
}

export interface ScoreBreakdown {
  keyword_score: number;
  skills_score: number;
  experience_score: number;
  education_score: number;
  formatting_score: number;
  completeness_score: number;
}

export interface MissingKeywordsByCategory {
  technical_skills: string[];
  programming_languages: string[];
  frameworks_and_tools: string[];
  soft_skills: string[];
  industry_specific_terms: string[];
}

export interface SkillsAnalysisResult {
  matching_skills: string[];
  missing_skills: string[];
  relevant_skills: string[];
  needs_stronger_evidence: string[];
}

export interface SectionEvaluation {
  section_name: string;
  present: boolean;
  status: "complete" | "partial" | "missing";
  feedback: string;
}

export interface ImprovementRecommendation {
  category: string;
  title: string;
  detail: string;
  priority: "high" | "medium" | "low";
}

export interface AnalysisReportPayload {
  mode: "job_targeted" | "general_quality";
  score_band: "Strong Match" | "Good Match" | "Needs Improvement" | "Weak Match";
  disclaimer: string;
  explanations: Record<string, string>;
  matching_keywords: string[];
  missing_keywords: MissingKeywordsByCategory;
  skills_analysis: SkillsAnalysisResult;
  section_analysis: SectionEvaluation[];
  recommendations: ImprovementRecommendation[];
  ai_available: boolean;
  ai_status_message: string;
}

export interface AnalysisRecord {
  id: number;
  resume_id: number;
  resume_file_name?: string;
  job_title: string;
  job_description: string;
  overall_score: number;
  keyword_score: number;
  skills_score: number;
  experience_score: number;
  education_score: number;
  formatting_score: number;
  completeness_score: number;
  analysis_result: AnalysisReportPayload;
  created_at: string;
}

export interface AISuggestionRecord {
  id: number;
  analysis_id: number;
  suggestion_type: string;
  original_text: string;
  improved_text: string;
  created_at: string;
}

export interface DashboardStats {
  total_analyses: number;
  total_resumes: number;
  average_score: number;
  best_score: number;
  ai_available: boolean;
  trend: Array<{
    date: string;
    score: number;
    job_title: string;
  }>;
}
