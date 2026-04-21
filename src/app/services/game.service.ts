import { Injectable, signal, computed } from '@angular/core';

export interface GameScore {
  game: string;
  score: number;
  total: number;
  stars: number;
  timestamp: number;
}

@Injectable({
  providedIn: 'root'
})
export class GameService {
  private readonly STORAGE_KEY = 'german-lesson-6-scores';

  private scores = signal<GameScore[]>(this.loadScores());
  private currentScore = signal(0);
  private currentStreak = signal(0);
  private questionsAnswered = signal(0);

  readonly score = this.currentScore.asReadonly();
  readonly streak = this.currentStreak.asReadonly();
  readonly answered = this.questionsAnswered.asReadonly();
  readonly allScores = this.scores.asReadonly();

  readonly totalStars = computed(() => {
    return this.scores().reduce((sum, s) => sum + s.stars, 0);
  });

  private loadScores(): GameScore[] {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  }

  private saveScores(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.scores()));
    } catch {
      console.warn('Could not save scores to localStorage');
    }
  }

  startGame(): void {
    this.currentScore.set(0);
    this.currentStreak.set(0);
    this.questionsAnswered.set(0);
  }

  answerQuestion(correct: boolean): number {
    this.questionsAnswered.update(q => q + 1);

    if (correct) {
      const streakBonus = Math.min(this.currentStreak(), 5);
      const points = 10 + streakBonus;
      this.currentScore.update(s => s + points);
      this.currentStreak.update(s => s + 1);
      return points;
    } else {
      this.currentStreak.set(0);
      return 0;
    }
  }

  finishGame(gameName: string, totalQuestions: number): GameScore {
    const score = this.currentScore();
    const maxScore = totalQuestions * 15;
    const percentage = (score / maxScore) * 100;

    let stars = 0;
    if (percentage >= 95) stars = 3;
    else if (percentage >= 80) stars = 2;
    else if (percentage >= 60) stars = 1;

    const gameScore: GameScore = {
      game: gameName,
      score,
      total: maxScore,
      stars,
      timestamp: Date.now(),
    };

    this.scores.update(scores => {
      const existingIndex = scores.findIndex(s => s.game === gameName);
      if (existingIndex >= 0) {
        if (score > scores[existingIndex].score) {
          scores[existingIndex] = gameScore;
        }
      } else {
        scores.push(gameScore);
      }
      return [...scores];
    });

    this.saveScores();
    return gameScore;
  }

  getGameScore(gameName: string): GameScore | undefined {
    return this.scores().find(s => s.game === gameName);
  }

  resetScores(): void {
    this.scores.set([]);
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
