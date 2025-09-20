// API helper functions for Flask backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

interface PendingSessionResponse {
  pending: boolean;
  session_id?: string;
}

interface QuestionResponse {
  question_id: string;
  question: string;
  answers: string[];
  category: string;
  difficulty: string;
  type: 'multiple' | 'boolean';
}

interface QuestionBreakdown {
  difficulty: string;
  type: string;
  correct: boolean;
  diff_mult: number;
  type_mult: number;
  reward_for_question: number;
}

interface RewardData {
  total_reward: number;
  base_gain: number;
  tier_multiplier: number;
  correct_count: number;
  total_questions: number;
  question_breakdown: QuestionBreakdown[];
}

interface AnswerResponse {
  status: 'ok' | 'completed';
  tokens_earned?: number;
  correct_count?: number;
  total_questions?: number;
  reward?: RewardData;
}

interface NewSessionResponse {
  session_id: string;
  question: QuestionResponse;
}

class TriviaAPI {
  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    return {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    };
  }

  async checkPendingSession(): Promise<PendingSessionResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/trivia/pending`, {
        method: 'GET',
        headers: this.getAuthHeaders()
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error checking pending session:', error);
      throw error;
    }
  }

  async startNewSession(params: {
    category: string;
    difficulty: 'easy' | 'medium' | 'hard';
    type: 'multiple' | 'boolean';
  }): Promise<NewSessionResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/trivia`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(params)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error starting new session:', error);
      throw error;
    }
  }

  async getNextQuestion(sessionId: string): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/trivia/next`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify({ session_id: sessionId })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      // Check if we have the full question object or just the nested question
      return data.question || data;
    } catch (error) {
      console.error('Error getting next question:', error);
      throw error;
    }
  }

  async submitAnswer(params: {
    session_id: string;
    question_id: string;
    user_answer: string;
  }): Promise<AnswerResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/trivia/answer`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(params)
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error submitting answer:', error);
      throw error;
    }
  }
}

export const triviaAPI = new TriviaAPI();
export type { 
  PendingSessionResponse, 
  QuestionResponse, 
  AnswerResponse, 
  NewSessionResponse,
  RewardData,
  QuestionBreakdown 
};