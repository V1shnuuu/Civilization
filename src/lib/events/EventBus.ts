import { CivilizationEvent, EventType } from './types';

type EventCallback = (event: CivilizationEvent) => void;

class EventBus {
  private listeners: Map<string, EventCallback[]> = new Map();

  subscribe(type: EventType | '*', callback: EventCallback): () => void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, []);
    }
    this.listeners.get(type)!.push(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.listeners.get(type);
      if (callbacks) {
        this.listeners.set(type, callbacks.filter(cb => cb !== callback));
      }
    };
  }

  emit(type: EventType, message: string, payload?: any) {
    const event: CivilizationEvent = {
      id: `evt-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      message,
      payload
    };

    // Notify specific listeners
    if (this.listeners.has(type)) {
      this.listeners.get(type)!.forEach(cb => cb(event));
    }

    // Notify wildcard listeners
    if (this.listeners.has('*')) {
      this.listeners.get('*')!.forEach(cb => cb(event));
    }
  }
}

export const eventBus = new EventBus();
