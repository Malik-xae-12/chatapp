import { ChatSession, ChatMessage } from '../types';

const SESSIONS_STORAGE_KEY = 'sales2signoff_sessions_v2';

class HistoryStorageService {
  public getSessions(): ChatSession[] {
    const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
    if (!raw) {
      const initial = this.createInitialSession();
      return [initial];
    }
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return [this.createInitialSession()];
      }
      return parsed;
    } catch {
      return [this.createInitialSession()];
    }
  }

  public saveSessions(sessions: ChatSession[]): void {
    localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
  }

  public createNewSession(title: string = 'New chat'): ChatSession {
    const sessions = this.getSessions();
    const newSession: ChatSession = {
      id: 'session-' + Date.now(),
      title,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: []
    };
    const updated = [newSession, ...sessions];
    this.saveSessions(updated);
    return newSession;
  }

  public addMessageToSession(sessionId: string, message: ChatMessage): void {
    const sessions = this.getSessions();
    const updated = sessions.map(s => {
      if (s.id === sessionId) {
        // If it's the first user message, update session title to summarize
        let title = s.title;
        if (s.messages.length === 0 && message.sender === 'user') {
          title = message.content.slice(0, 30) + (message.content.length > 30 ? '...' : '');
        }
        return {
          ...s,
          title,
          updatedAt: new Date().toISOString(),
          messages: [...s.messages, message]
        };
      }
      return s;
    });
    this.saveSessions(updated);
  }

  public deleteSession(sessionId: string): void {
    const sessions = this.getSessions().filter(s => s.id !== sessionId);
    if (sessions.length === 0) {
      this.createInitialSession();
    } else {
      this.saveSessions(sessions);
    }
  }

  public clearAll(): void {
    localStorage.removeItem(SESSIONS_STORAGE_KEY);
    this.createInitialSession();
  }

  private createInitialSession(): ChatSession {
    const initial: ChatSession = {
      id: 'session-default-01',
      title: 'New chat',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: []
    };
    this.saveSessions([initial]);
    return initial;
  }
}

export const historyStorageService = new HistoryStorageService();
