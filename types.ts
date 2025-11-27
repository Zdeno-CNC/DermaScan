export interface SkinAnalysisMetrics {
  fineLines: number;
  textureElasticity: number;
  volumeSagging: number;
  eyeArea: number;
  pigmentation: number;
  estimatedAge: number;
}

export interface AnalysisResponse {
  metrics: SkinAnalysisMetrics;
  summary: string;
}

export enum AppState {
  IDLE = 'IDLE',
  SCANNING = 'SCANNING', // The visual laser effect
  ANALYZING = 'ANALYZING', // Waiting for API
  RESULTS = 'RESULTS',
  ERROR = 'ERROR'
}
