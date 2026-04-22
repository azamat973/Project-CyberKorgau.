import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  
  constructor(private router: Router) {}
  
  // Тегін тексеру бастау - Қызметтер бетіне өту
  startTest(): void {
    this.router.navigate(['/services']);
  }
  
  // AI Қорғаныс карточкасы - Шешім бетіне өту
  goToAICybersecurity(): void {
    this.router.navigate(['/solution']);
  }
  
  // Статистика карточкасы - Проблема бетіне өту
  goToStatistics(): void {
    this.router.navigate(['/problem']);
  }
  
  // Тегін оқыту карточкасы - Оқыту курстары бетіне өту
  goToFreeCourses(): void {
    this.router.navigate(['/courses']);
  }
}