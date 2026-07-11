export interface Mission {
  id: string;
  objective: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  context?: Record<string, any>;
}

export interface Task {
  id: string;
  description: string;
  assignedTo: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  result?: any;
}

export interface AgentResponse {
  agentName: string;
  status: 'success' | 'error';
  message: string;
  data?: any;
  nextSteps?: Task[];
}

export interface SwarmDecision {
  decisionId: string;
  rationale: string;
  action: string;
  confidence: number;
}
