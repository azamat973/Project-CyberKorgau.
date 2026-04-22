import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-problem',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './problem.component.html',
  styleUrls: ['./problem.css']
})
export class ProblemComponent {
  // Статистикалық деректер
  stat1: number = 10.5;
  stat2: number = 60;
  
  // Қазақстан бойынша статистика
  kzStats = {
    smePercentage: 90,
    cyberAttacks2025: 30000,
    avgLossPerAttack: 2.9,
    companiesWithoutSecurity: 67
  };
  
  // ==================== ТЕСТКЕ АРНАЛҒАН ЛОГИКА ====================
  score: number = 0;
  result: string = '';
  answeredQuestions = new Set<number>();
  selectedAnswers = new Map<number, number>();
  
  // Жауап беру функциясы
  answer(question: number, correct: boolean, option: number): void {
    // Егер бұрын жауап берілген болса, қайта жауап беруге болмайды
    if (this.answeredQuestions.has(question)) return;
    
    // Таңдауды сақтау
    this.selectedAnswers.set(question, option);
    this.answeredQuestions.add(question);
    
    // Ұпай есептеу
    if (correct) {
      this.score++;
    }
    
    // Барлық 4 сұраққа жауап берілгенін тексеру
    if (this.answeredQuestions.size === 4) {
      this.result = `📊 Нәтиже: ${this.score}/4`;
      
      if (this.score === 4) {
        this.result += ' — Өте жақсы! 🎉 Сіз киберқауіпсіздікті жақсы білесіз!';
      } else if (this.score >= 2) {
        this.result += ' — Жақсы, бірақ абай болыңыз! 📚 Курстарымызды оқуға кеңес береміз.';
      } else {
        this.result += ' — Қауіпті аймақтасыз! ⚠️ Дереу курстарымызға жазылыңыз!';
      }
    }
  }
  
  // Таңдалған кнопкаға стиль беру
  getClass(question: number, option: number): string {
    return this.selectedAnswers.get(question) === option ? 'selected' : '';
  }
  
  // Severity класын анықтау (егер қажет болса)
  getSeverityClass(severity: string): string {
    switch(severity) {
      case 'Жоғары': return 'severity-high';
      case 'Орташа': return 'severity-medium';
      default: return 'severity-low';
    }
  }
}