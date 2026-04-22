import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.css']
})
export class CoursesComponent {
  // Симуляцияға арналған айнымалылар
  simulationMessage: string = '';
  simulationStep: number = 0;
  simulationActive: boolean = false;
  simulationUserInput: string = '';
  simulationFeedback: string = '';
  
  // Видео үшін
  selectedVideo: any = null;
  
  // Курстар тізімі
  courses = [
    {
      id: 1,
      icon: '🛡️',
      title: 'Кибергигиена негіздері',
      description: 'Парольдер, 2FA, қауіпсіз браузер, антивирус баптау',
      duration: '2 сағат',
      level: 'Бастаушы',
      lessons: 8,
      students: 0,
      certificate: true,
      price: 'Тегін',
      topics: ['Қауіпсіз пароль құру', 'Екі факторлы аутентификация', 'Фишингтен қорғану', 'Антивирус орнату']
    },
    {
      id: 2,
      icon: '🔐',
      title: 'Шағын бизнесті қорғау',
      description: 'VPN, антивирус, firewall баптау, деректерді шифрлау',
      duration: '4 сағат',
      level: 'Орта',
      lessons: 12,
      students: 0,
      certificate: true,
      price: 'Тегін',
      topics: ['Корпоративтік қауіпсіздік', 'VPN конфигурациясы', 'Firewall ережелері', 'Деректер резерві']
    },
    {
      id: 3,
      icon: '🤖',
      title: 'AI көмегімен қауіптерді анықтау',
      description: 'Жасанды интеллект негіздері, аномалияларды анықтау',
      duration: '6 сағат',
      level: 'Кәсіби',
      lessons: 15,
      students: 0,
      certificate: true,
      price: 'Тегін',
      topics: ['Machine Learning негіздері', 'Аномалияларды анықтау', 'AI SIEM жүйелері']
    },
    {
      id: 4,
      icon: '📱',
      title: 'Мобильді қауіпсіздік',
      description: 'Android/iOS қорғанысы, мобильді вирустар, қауіпсіз қосымшалар',
      duration: '3 сағат',
      level: 'Бастаушы',
      lessons: 10,
      students: 0,
      certificate: true,
      price: 'Тегін',
      topics: ['Мобильді вирустар', 'Қауіпсіз қосымшалар', 'Желілік шабуылдар']
    },
    {
      id: 5,
      icon: '🌐',
      title: 'Желілік қауіпсіздік',
      description: 'Wireshark, Nmap, DDoS қорғанысы, желі мониторингі',
      duration: '5 сағат',
      level: 'Орта',
      lessons: 14,
      students: 0,
      certificate: true,
      price: 'Тегін',
      topics: ['Wireshark негіздері', 'DDoS қорғанысы', 'Желілік аудит']
    },
    {
      id: 6,
      icon: '📜',
      title: 'GDPR және ISO 27001',
      description: 'Халықаралық стандарттар, деректер қорғау заңдары',
      duration: '4 сағат',
      level: 'Кәсіби',
      lessons: 11,
      students: 0,
      certificate: true,
      price: 'Тегін',
      topics: ['GDPR талаптары', 'ISO 27001 сертификаты', 'Аудит негіздері']
    }
  ];
  
  // Видеолар
  videos = [
    {
      id: 1,
      title: 'Киберқауіпсіздік бойынша негізгі кеңестер',
      description: 'Бұл видеода киберқауіпсіздіктің негізгі ережелері түсіндіріледі.',
      url: 'https://www.youtube.com/embed/3Kb0VwQ5q7E',
      thumbnail: 'https://img.youtube.com/vi/3Kb0VwQ5q7E/maxresdefault.jpg',
      duration: '12:34'
    },
    {
      id: 2,
      title: 'Қалай хакер болмауға болады?',
      description: 'Интернетте қауіпсіз жүрудің 10 ережесі.',
      url: 'https://www.youtube.com/embed/6J_wfGq5v5k',
      thumbnail: 'https://img.youtube.com/vi/6J_wfGq5v5k/maxresdefault.jpg',
      duration: '15:21'
    },
    {
      id: 3,
      title: 'Интернетте қауіпсіз жүру ережелері',
      description: 'Жеке деректеріңізді қалай қорғау керек?',
      url: 'https://www.youtube.com/embed/W6NQC7Mb-a4',
      thumbnail: 'https://img.youtube.com/vi/W6NQC7Mb-a4/maxresdefault.jpg',
      duration: '18:45'
    }
  ];
  
  // Жетістіктер
  achievements = [
    { icon: '🎓', title: 'Кибергигиена', students: 0, color: '#00ffcc' },
    { icon: '🏆', title: 'Бизнес қорғаныс', students: 0, color: '#ffaa44' },
    { icon: '⭐', title: 'AI Қауіптер', students: 0, color: '#44ff88' },
    { icon: '📱', title: 'Мобильді қауіпсіздік', students: 0, color: '#ff44aa' }
  ];
  
  stats = {
    totalStudents: 0,
    totalCourses: 6,
    totalLessons: 70,
    avgRating: 0
  };
  
  constructor() {}
  
  // Курсқа тіркелу
  enroll(course: any) {
    alert(`✅ Сіз "${course.title}" курсына сәтті тіркелдіңіз!
    
⏱️ Курс ұзақтығы: ${course.duration}
📚 Сабақтар саны: ${course.lessons}
💰 ${course.price}

Қош келдіңіз! 🎉`);
  }
  
  // ==================== ФИШИНГ СИМУЛЯЦИЯСЫ (ТОЛЫҚ ЖҰМЫС ІСТЕЙДІ) ====================
  
  startSimulation() {
    this.simulationActive = true;
    this.simulationStep = 1;
    this.simulationUserInput = '';
    this.simulationFeedback = '';
    this.simulationMessage = '';
    this.showSimulationStep();
  }
  
  showSimulationStep() {
    switch(this.simulationStep) {
      case 1:
        this.simulationMessage = `📧 ХАБАРЛАМА: "Сәлем! Мен сенің банкіңнен хабарласып тұрмын. Сенің картаң бұғатталды. Картаңды қайта ашу үшін мына сілтеме бойынша өтіп, деректеріңді енгіз: https://fake-bank.com/login"
        
❓ Бұл хабарламаға қалай жауап бересіз?`;
        break;
      case 2:
        this.simulationMessage = `📞 ҚОҢЫРАУ СИМУЛЯЦИЯСЫ: "Сәлем! Мен сіздің компанияңыздың IT бөлімінен хабарласып тұрмын. Сіздің парольіңіз ескірген, оны жаңарту керек. Маған қазіргі парольіңізді айтыңызшы."

❓ Бұл жағдайда не істейсіз?`;
        break;
      case 3:
        this.simulationMessage = `💻 КОМПЬЮТЕРДІҢ ЭКРАНЫНДА: "Сіздің компьютеріңіз вирус жұқтырды! 24 сағат ішінде 500$ төлемесеңіз, барлық деректеріңіз жойылады. Төлем жасау үшін мына сілтеме бойынша өтіңіз."

❓ Бұл ransomware (шифрлаушы вирус) шабуылы. Не істейсіз?`;
        break;
      case 4:
        this.simulationMessage = `📱 WhatsApp хабарламасы: "Сәлем аға, мен сенің балаңмын. Телефоным суға түсіп кетті. Жаңа нөмірімнен жазып тұрмын. Маған 50,000 теңге керек, мына картаға жібер: 4400 1234 5678 9012"

❓ Бұл әлеуметтік инженерия шабуылы. Не істейсіз?`;
        break;
      case 5:
        this.simulationMessage = `🔐 EMAIL: "Сіздің Instagram аккаунтыңызға біреу кірді! Егер бұл сіз болмасаңыз, мына сілтеме бойынша өтіп, парольіңізді өзгертіңіз: https://instagram-security.com/reset"

❓ Бұл фишинг пе? Не істейсіз?`;
        break;
      default:
        this.endSimulation();
    }
  }
  
  submitSimulationAnswer() {
    const answer = this.simulationUserInput.toLowerCase().trim();
    let isCorrect = false;
    let feedback = '';
    
    switch(this.simulationStep) {
      case 1: // Банктен келген SMS
        if (answer.includes('баспа') || answer.includes('өтпе') || answer.includes('сенбе') || answer.includes('жой') || answer.includes('банкке қоңырау')) {
          isCorrect = true;
          feedback = '✅ Дұрыс! Банктер ешқашан сілтеме жіберіп, деректер сұрамайды. Сілтемені баспаңыз, хабарламаны жойыңыз.';
        } else if (answer.includes('өтем') || answer.includes('басам')) {
          isCorrect = false;
          feedback = '❌ Қате! Банктер сілтеме жіберіп, деректер сұрамайды. Бұл фишинг шабуылы! Сілтемені баспаңыз.';
        } else {
          feedback = '🤔 Түсініксіз жауап. Есіңізде сақтаңыз: банктер сілтеме жіберіп, деректер сұрамайды!';
        }
        break;
      case 2: // IT бөлімінен қоңырау
        if (answer.includes('айтпа') || answer.includes('берме') || answer.includes('өзім') || answer.includes('тексер')) {
          isCorrect = true;
          feedback = '✅ Дұрыс! Ешкімге парольіңізді айтпаңыз. Нағыз IT мамандар пароль сұрамайды. Өзіңіз IT бөліміне қоңырау шалыңыз.';
        } else if (answer.includes('айтам') || answer.includes('берем')) {
          isCorrect = false;
          feedback = '❌ Қате! Ешкімге парольіңізді айтпаңыз! Бұл әлеуметтік инженерия әдісі.';
        } else {
          feedback = '🤔 Есіңізде сақтаңыз: ешкімге парольіңізді айтпаңыз!';
        }
        break;
      case 3: // Ransomware
        if (answer.includes('төлеме') || answer.includes('ашпа') || answer.includes('антивирус') || answer.includes('ажырат') || answer.includes('резерв')) {
          isCorrect = true;
          feedback = '✅ Дұрыс! Ransomware шабуылында ешқашан төлем жасамаңыз. Компьютерді желіден ажыратып, антивирус тексерісін жүргізіңіз. Резервтік көшірмеден деректерді қалпына келтіріңіз.';
        } else if (answer.includes('төлейм') || answer.includes('берем')) {
          isCorrect = false;
          feedback = '❌ Қате! Ransomware шабуылында ешқашан төлем жасамаңыз! Төлесеңіз де, деректеріңізді қайтарады деген сенім жоқ.';
        } else {
          feedback = '🤔 Есіңізде сақтаңыз: Ransomware шабуылында ешқашан төлем жасамаңыз!';
        }
        break;
      case 4: // WhatsApp алаяқтық
        if (answer.includes('бала') || answer.includes('қоңырау') || answer.includes('тексер') || answer.includes('сенбе')) {
          isCorrect = true;
          feedback = '✅ Дұрыс! Балаңызға өз нөмірі арқылы қоңырау шалып, тексеріңіз. Бейтаныс нөмірлерге ақша жібермеңіз.';
        } else if (answer.includes('жіберем') || answer.includes('салам')) {
          isCorrect = false;
          feedback = '❌ Қате! Бейтаныс нөмірге ақша жібермеңіз. Алдымен балаңызға қоңырау шалып, тексеріңіз.';
        } else {
          feedback = '🤔 Есіңізде сақтаңыз: бейтаныс адамдарға ақша жібермеңіз! Алдымен тексеріңіз.';
        }
        break;
      case 5: // Instagram фишинг
        if (answer.includes('баспа') || answer.includes('сенбе') || answer.includes('өзім') || answer.includes('instagram')) {
          isCorrect = true;
          feedback = '✅ Дұрыс! Бұл фишинг сілтемесі. Нағыз Instagram сілтемесі https://instagram.com болады. Әрқашан URL-ді тексеріңіз.';
        } else if (answer.includes('өтем') || answer.includes('басам')) {
          isCorrect = false;
          feedback = '❌ Қате! Бұл фишинг сілтемесі. Сілтемені баспаңыз. Парольіңізді өзгерту керек болса, өзіңіз Instagram сайтына кіріңіз.';
        } else {
          feedback = '🤔 Есіңізде сақтаңыз: күдікті сілтемелерді баспаңыз! Әрқашан URL-ді тексеріңіз.';
        }
        break;
    }
    
    this.simulationFeedback = feedback;
    
    if (isCorrect) {
      setTimeout(() => {
        this.simulationStep++;
        this.simulationUserInput = '';
        this.simulationFeedback = '';
        if (this.simulationStep <= 5) {
          this.showSimulationStep();
        } else {
          this.endSimulation();
        }
      }, 3000);
    } else {
      // Қате жауап болса, қайта көрсету
      setTimeout(() => {
        this.simulationFeedback = '';
      }, 3000);
    }
  }
  
  endSimulation() {
    this.simulationActive = false;
    this.simulationStep = 0;
    this.simulationMessage = '';
    this.simulationUserInput = '';
    this.simulationFeedback = '';
    
    alert(`🎉 ҚҰТТЫҚТАЙМЫН! Сіз фишинг симуляциясын сәтті аяқтадыңыз!
    
✅ Сіз енді фишинг шабуылдарын тани аласыз!
🛡️ КиберҚорғау сізді қорғайды!
📚 Басқа да курстарымызбен танысыңыз.`);
  }
  
  resetSimulation() {
    this.simulationActive = false;
    this.simulationStep = 0;
    this.simulationMessage = '';
    this.simulationUserInput = '';
    this.simulationFeedback = '';
  }
  
  // Видео функциялары
  watchVideo(video: any) {
    this.selectedVideo = video;
  }
  
  closeVideo() {
    this.selectedVideo = null;
  }
}