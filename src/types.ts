export type TimeUnit = 'medio sprint' | '1 sprint' | '2 sprints';

export interface UserInput {
  userStory: string;
  timeAvailable: number;
  timeUnit: TimeUnit;
  context: string;
  squad: string;
  quarter: string;
  currentMonth: string;
  targetSprint: string;
}

export interface ArtifactProposition {
  name: string;
  justification: string;
  description: string;
  estimatedTime: string;
  priority: 'Crítico' | 'Recomendado' | 'Opcional';
  omissionRisk: string;
}

export interface TimelinePhase {
  period: string;
  activities: string[];
}

export interface PlanningScenario {
  name: string;
  description: string;
  artifacts: string[];
  tradeoffs: string;
}

export interface UXRPlanningResponse {
  strategicSummary: {
    interpretation: string;
    detectedRisks: string[];
    complexity: 'Baja' | 'Media' | 'Alta';
    recommendedFocus: string;
    capacityWarning?: {
      isAlert: boolean;
      message: string;
      sprintExceededCount: number;
    };
  };
  recommendedPlan: ArtifactProposition[];
  timeline: {
    totalEstimated: string;
    distribution: TimelinePhase[];
  };
  scenarios: {
    lean: PlanningScenario;
    recommended: PlanningScenario;
    robust: PlanningScenario;
  };
}
