import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-solution',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './solution.component.html',
  styleUrls: ['./solution.css']
})
export class SolutionComponent {
  // Негізгі шешімдер
  mainSolutions = [
    {
      icon: '🔍',
      title: 'Автоматты Vulnerability Scan',
      description: 'Сіздің сайтыңызды 50+ түрлі әлсіздікке тексеріп, нәтижесін есеп береді',
      features: ['XSS, SQL Injection тексеру', 'SSL сертификатын тексеру', 'Ашық порттарды анықтау', 'Толық есеп беру'],
      color: '#00ffcc'
    },
    {
      icon: '🧠',
      title: 'AI-мен қауіптерді ерте анықтау',
      description: 'Жасанды интеллект көмегімен күдікті әрекеттерді 24/7 бақылайды',
      features: ['Аномалияларды анықтау', 'Нақты уақыт мониторингі', 'Автоматты хабарландыру', 'Қауіптерді болжау'],
      color: '#ff44aa'
    },
    {
      icon: '🎮',
      title: 'Симуляциялық шабуылдар',
      description: 'Нақты шабуылдарды қауіпсіз ортада үйреніп, қорғану дағдыларын қалыптастыру',
      features: ['Фишинг симуляциясы', 'Әлеуметтік инженерия', 'Ransomware симуляциясы', 'Нәтиже талдауы'],
      color: '#ffaa44'
    },
    {
      icon: '📜',
      title: 'Тегін курстар мен сертификаттар',
      description: 'Халықаралық стандарттарға сай оқыту және сертификаттау',
      features: ['6+ онлайн курс', 'Халықаралық сертификат', 'Видеосабақтар', 'Тестілеу жүйесі'],
      color: '#44ff88'
    },
    {
      icon: '🛡️',
      title: '24/7 Қолдау қызметі',
      description: 'Кибершабуыл кезінде жедел көмек және консультация',
      features: ['Тәулік бойы қолдау', 'Төтенше жағдайларда көмек', 'Telegram бот', 'Білікті мамандар'],
      color: '#8888ff'
    },
    {
      icon: '📊',
      title: 'Қауіп мониторингі',
      description: 'Бизнесіңіздің қауіпсіздік деңгейін бақылау панелі',
      features: ['Интерактивті дашборд', 'Статистикалық есептер', 'Қауіптер картасы', 'Ұсыныстар'],
      color: '#ff8888'
    }
  ];

  // Статистикалық деректер
  stats = [
    { value: 93, label: 'Шабуылдардың алдын алу', icon: '📉', suffix: '%' },
    { value: 70, label: 'Қауіптерді азайту', icon: '📊', suffix: '%' },
    { value: 15000, label: 'Қорғалған сайттар', icon: '🌐', suffix: '+' },
    { value: 24, label: 'Қолдау көрсету', icon: '⏰', suffix: '/7' }
  ];

  // Жұмыс процесі
  workProcess = [
    { step: 1, title: 'Тіркелу', description: 'Сайтқа тегін тіркеліп, жеке кабинет ашыңыз', icon: '📝' },
    { step: 2, title: 'Тексеру', description: 'Сайтыңызды немесе бизнесіңізді сканерлеңіз', icon: '🔍' },
    { step: 3, title: 'Қорғау', description: 'Ұсыныстар бойынша қауіпсіздікті күшейтіңіз', icon: '🛡️' },
    { step: 4, title: 'Оқыту', description: 'Қызметкерлеріңізді кибергигиенаға үйретіңіз', icon: '🎓' }
  ];

  // Технологиялар
  technologies = [
    { name: 'Angular 19', icon: '🅰️', description: 'Қуатты фронтенд фреймворк' },
    { name: 'AI/ML', icon: '🧠', description: 'Жасанды интеллект және машиналық оқыту' },
    { name: 'Blockchain', icon: '⛓️', description: 'Деректерді қорғау жүйесі' },
    { name: 'Cloud Security', icon: '☁️', description: 'Бұлтты технологиялар' }
  ];

  // Артықшылықтар
  advantages = [
    { title: 'Толық тегін', description: 'Барлық негізгі қызметтер тегін', icon: '💰' },
    { title: 'Қазақ тілінде', description: 'Толық қазақша интерфейс', icon: '🇰🇿' },
    { title: 'Жылдам нәтиже', description: '5 минут ішінде тексеру', icon: '⚡' },
    { title: 'Кәсіби мамандар', description: 'Тәжірибелі команда', icon: '👨‍💻' }
  ];

  selectedSolution: any = null;
  router: any;

  showDetails(solution: any) {
    this.selectedSolution = solution;
  }

  closeDetails() {
    this.selectedSolution = null;
  }
  // Қызметтер бетіне өту
  goToServices(): void {
    this.router.navigate(['/services']);
  }
  
  // Оқыту курстары бетіне өту
  goToCourses(): void {
    this.router.navigate(['/courses']);
  }
}