import { CivilizationContextType } from '@/context/CivilizationContext';
import { NodeStatus } from '@/types';
import { Mission as SwarmMission } from './types';
import { supervisorThink } from './supervisor';
import { researchExecute } from './research';
import { architectDesign } from './architect';
import { builderBuild } from './builder';
import { criticReview } from './critic';
import { evolutionUpdate } from './evolution';

export class SwarmService {
  private context: CivilizationContextType;

  constructor(context: CivilizationContextType) {
    this.context = context;
  }

  private updateAllOrganisms(status: NodeStatus) {
    this.context.state.organisms.forEach(org => {
      this.context.updateOrganism(org.id, { status });
    });
  }

  async runMission(objective: string) {
    const mission: SwarmMission = {
      id: `mission-${Date.now()}`,
      objective,
      status: 'in_progress',
    };

    this.context.addTimelineEvent(`Mission received: ${objective}`, 'general');
    
    // Supervisor thinking
    this.updateAllOrganisms('thinking');
    await supervisorThink(mission as any);
    this.context.addTimelineEvent('Supervisor completed thinking phase.', 'research');

    // Research completed
    this.updateAllOrganisms('working');
    await this.runResearch(mission as any);

    // Architecture designed
    await this.runArchitecture(mission as any);

    // Builder finished
    await this.runBuilder(mission as any);

    // Critic reviewed
    await this.runCritic(mission as any);

    // Evolution updated civilization
    await this.runEvolution(mission as any);

    // Mission completed
    this.updateAllOrganisms('completed');
    this.context.addTimelineEvent('Mission completed successfully.', 'evolution');

    // Reset back to idle after a short delay
    setTimeout(() => {
      this.updateAllOrganisms('idle');
    }, 2000);
  }

  async runResearch(mission: SwarmMission) {
    const res = await researchExecute(mission as any);
    this.context.addTimelineEvent(res.message, 'research');
    return res;
  }

  async runArchitecture(mission: SwarmMission) {
    const res = await architectDesign(mission as any);
    this.context.addTimelineEvent(res.message, 'colony');
    return res;
  }

  async runBuilder(mission: SwarmMission) {
    const res = await builderBuild(mission as any);
    this.context.addTimelineEvent(res.message, 'colony');
    return res;
  }

  async runCritic(mission: SwarmMission) {
    const res = await criticReview(mission as any);
    this.context.addTimelineEvent(res.message, 'research');
    return res;
  }

  async runEvolution(mission: SwarmMission) {
    const res = await evolutionUpdate(mission as any);
    this.context.changeGeneration();
    this.context.addTimelineEvent(res.message, 'evolution');
    return res;
  }
}
