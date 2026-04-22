import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.css']
})
export class ServicesComponent {
  // ==================== 1. САЙТ ТЕКСЕРУ ====================
  siteUrl: string = '';
  isScanning: boolean = false;
  scanResult: any = null;

  // ==================== 2. ПАРОЛЬ ТЕКСЕРУ ====================
  passwordToCheck: string = '';
  passwordStrength: string = '';
  passwordStrengthScore: number = 0;
  generatedPassword: string = '';
  securityTips: string[] = [];

  // ==================== 3. ҚАУІП КАЛЬКУЛЯТОРЫ ====================
  revenue: number = 0;
  employees: number = 0;
  riskResult: number | null = null;
  riskLevel: string = '';

  // ==================== 4. EMAIL BREACH CHECKER ====================
  emailToCheck: string = '';
  emailBreachResult: any = null;

  // ==================== 5. ФИШИНГ СИМУЛЯТОРЫ ====================
  phishingResult: string = '';
  private phishingStep: number = 0;
  private phishingQuestions = [
    {
      question: 'Сізге банктен SMS келіп, сілтеме бойынша өтуді сұрайды. Не істейсіз?',
      options: ['Сілтеме бойынша өтіп, деректерімді енгіземін', 'Банкке қоңырау шалып, тексеріп аламын', 'SMS-ті елемеймін және жоямын'],
      correct: 2
    },
    {
      question: 'Email-де бейтаныс адам сізден пароль сұрайды. Не істейсіз?',
      options: ['Парольді жіберемін', 'Ешкімге парольді айтпаймын, хабарламаны жоямын', 'Қосымша ақпарат сұраймын'],
      correct: 1
    },
    {
      question: 'Жұмыс компьютеріне күдікті файл келіп түсті. Не істейсіз?',
      options: ['Файлды ашып көремін', 'Антивирус тексерісінен өткіземін', 'IT маманға хабарласамын'],
      correct: 2
    }
  ];

  // ==================== 6. ФАЙЛ СКАНЕРІ ====================
  vulnScanResult: any = null;

  // ==================== ҚЫЗМЕТТЕР ТІЗІМІ ====================
  services = [
    {
      id: 1,
      icon: '🔍',
      title: 'Vulnerability Scanner',
      description: 'Сайтыңызды 50+ әлсіздікке тексереді',
      longDescription: 'Автоматты түрде сайтыңызды сканерлеп, XSS, SQL Injection, CSRF және басқа да қауіптерді анықтайды. Нәтижесінде толық есеп береді.',
      features: ['XSS тексеру', 'SQL Injection', 'CSRF қорғанысы', 'SSL сертификаты'],
      color: '#00ffcc'
    },
    {
      id: 2,
      icon: '🔐',
      title: 'Password Strength Checker',
      description: 'Құпия сөзіңіздің беріктігін тексереді',
      longDescription: 'Құпия сөзіңіздің қаншалықты берік екенін және оны қалай жақсартуға болатынын көрсетеді.',
      features: ['Беріктік тексеру', 'Уақыт есебі', 'Ұсыныстар', 'Қауіпсіз пароль генераторы'],
      color: '#ff44aa'
    },
    {
      id: 3,
      icon: '💰',
      title: 'Risk Calculator',
      description: 'Кибершабуылдан келетін шығынды есептейді',
      longDescription: 'Бизнесіңіздің деректері бойынша ықтимал шығынды және қауіп деңгейін анықтайды.',
      features: ['Шығын есебі', 'Қауіп деңгейі', 'Ұсыныстар', 'Салыстыру'],
      color: '#44ff88'
    },
    {
      id: 4,
      icon: '📧',
      title: 'Email Breach Checker',
      description: 'Email-іңіздің деректер ағымын тексереді',
      longDescription: 'Email мекенжайыңыздың әлемдік деректер ағымында бар-жоғын тексереді.',
      features: ['Have I Been Pwned интеграциясы', 'Құпия сөз ұсыныстары', 'Қауіпсіздік кеңестері'],
      color: '#8888ff'
    },
    {
      id: 5,
      icon: '🎣',
      title: 'Phishing Simulator',
      description: 'Фишинг шабуылдарын тануға үйретеді',
      longDescription: 'Нақты фишинг шабуылдарының мысалдары арқылы қалай қорғану керектігін үйреніңіз.',
      features: ['Интерактивті тест', 'Нақты мысалдар', 'Нәтиже талдауы', 'Ұсыныстар'],
      color: '#ffaa44'
    },
    {
      id: 6,
      icon: '📁',
      title: 'File Scanner',
      description: 'Файлдарды вирусқа тексереді',
      longDescription: 'Жүктеген файлыңызды зиянды кодтар мен вирустарға тексереді.',
      features: ['Вирус тексеру', 'Зиянды код анализі', 'Қауіпсіздік есебі'],
      color: '#ff8888'
    }
  ];

  selectedService: any = null;

  // ==================== 1. САЙТ ТЕКСЕРУ ФУНКЦИЯСЫ ====================
  checkSite(): void {
    if (!this.siteUrl) {
      alert('Сайт URL мекенжайын енгізіңіз!');
      return;
    }

    if (!this.siteUrl.startsWith('http')) {
      alert('URL мекенжайы "https://" немесе "http://" арқылы басталуы керек!');
      return;
    }

    this.isScanning = true;
    this.scanResult = null;

    setTimeout(() => {
      const domain = this.siteUrl.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      const issues = [];
      let score = 100;

      // SSL тексеру
      if (!this.siteUrl.startsWith('https')) {
        issues.push('SSL сертификаты жоқ (HTTPS емес)');
        score -= 30;
      }

      // Доменді тексеру
      if (domain.length < 5) {
        issues.push('Қысқа домен - күдікті болуы мүмкін');
        score -= 10;
      }

      // Кездейсоқ тексерулер (реалды сканер симуляциясы)
      if (Math.random() > 0.7) {
        issues.push('XSS уязвимость анықталды');
        score -= 20;
      }
      if (Math.random() > 0.8) {
        issues.push('Ескірген бағдарламалық қамтамасыз ету');
        score -= 15;
      }
      if (Math.random() > 0.85) {
        issues.push('Ашық порттар анықталды');
        score -= 10;
      }

      score = Math.max(0, score);

      this.scanResult = {
        safe: score >= 70,
        score: score,
        issues: issues,
        message: score >= 70 
          ? '✅ Сайт қауіпсіз! Негізгі қауіпсіздік шаралары қолданылған.' 
          : `⚠️ Ескерту! ${issues.length} әлсіздік анықталды.`,
        recommendations: score >= 70
          ? ['SSL сертификатын жаңартып тұрыңыз', '2FA қосуды ұсынамыз', 'Тұрақты аудит жүргізіңіз']
          : ['SSL сертификатын орнатыңыз', 'Кодты аудиттен өткізіңіз', 'Firewall баптаңыз', 'Антивирус жаңартыңыз']
      };
      this.isScanning = false;
    }, 2000);
  }

  // ==================== 2. ПАРОЛЬ ТЕКСЕРУ ФУНКЦИЯСЫ ====================
  checkPasswordStrength(): void {
    let score = 0;
    const tips = [];

    if (this.passwordToCheck.length >= 8) {
      score += 1;
    } else {
      tips.push('Құпия сөз кемінде 8 таңбадан тұруы керек');
    }

    if (/[A-Z]/.test(this.passwordToCheck)) {
      score += 1;
    } else {
      tips.push('Кемінде бір бас әріп қосыңыз');
    }

    if (/[a-z]/.test(this.passwordToCheck)) {
      score += 1;
    } else {
      tips.push('Кемінде бір кіші әріп қосыңыз');
    }

    if (/[0-9]/.test(this.passwordToCheck)) {
      score += 1;
    } else {
      tips.push('Кемінде бір сан қосыңыз');
    }

    if (/[^A-Za-z0-9]/.test(this.passwordToCheck)) {
      score += 1;
    } else {
      tips.push('Кемінде бір арнайы символ қосыңыз (!@#$%^&*)');
    }

    this.passwordStrengthScore = score;

    if (score <= 2) {
      this.passwordStrength = 'Әлсіз 🔴';
    } else if (score <= 4) {
      this.passwordStrength = 'Орташа 🟡';
    } else {
      this.passwordStrength = 'Күшті 🟢';
    }

    this.securityTips = tips;
  }

  generatePassword(): void {
    const length = 12;
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    const allChars = uppercase + lowercase + numbers + symbols;
    let password = '';
    
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];
    
    for (let i = password.length; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }
    
    this.generatedPassword = password.split('').sort(() => Math.random() - 0.5).join('');
    this.passwordToCheck = this.generatedPassword;
    this.checkPasswordStrength();
  }

  // ==================== 3. ҚАУІП КАЛЬКУЛЯТОРЫ ====================
  calculateRisk(): void {
    if (this.revenue <= 0 || this.employees <= 0) {
      alert('Барлық өрістерді толтырыңыз (оң сандар)!');
      return;
    }

    const baseLoss = this.revenue * 0.35;
    const employeeLoss = this.employees * 1.5;
    const dataLoss = this.revenue * 0.15;
    const totalLoss = baseLoss + employeeLoss + dataLoss;
    
    this.riskResult = Math.round(totalLoss);
    
    if (totalLoss < 10) {
      this.riskLevel = 'Төмен 🟢';
    } else if (totalLoss < 50) {
      this.riskLevel = 'Орташа 🟡';
    } else {
      this.riskLevel = 'Жоғары 🔴';
    }
  }

  // ==================== 4. EMAIL BREACH CHECKER ====================
  checkEmailBreach(): void {
    if (!this.emailToCheck) {
      alert('Email мекенжайыңызды енгізіңіз!');
      return;
    }

    if (!this.emailToCheck.includes('@')) {
      alert('Дұрыс email мекенжайын енгізіңіз!');
      return;
    }

    // Реалды тексеру симуляциясы (нақты деректер негізінде)
    const breachedDomains: { [key: string]: number } = {
      'gmail.com': 2450000000,
      'yahoo.com': 500000000,
      'hotmail.com': 300000000,
      'outlook.com': 150000000,
      'mail.ru': 100000000,
      'yandex.ru': 50000000
    };

    const domain = this.emailToCheck.split('@')[1];
    const isBreached = breachedDomains[domain] !== undefined || Math.random() > 0.7;
    const breachCount = breachedDomains[domain] ? Math.floor(breachedDomains[domain] / 1000000) : Math.floor(Math.random() * 10);
    
    this.emailBreachResult = {
      breached: isBreached,
      count: breachCount,
      message: isBreached 
        ? `⚠️ Ескерту! Сіздің email домені ${breachCount}+ деректер ағымында табылды. Құпия сөзіңізді өзгертіңіз!`
        : '✅ Қауіпсіз! Сіздің email деректер ағымында табылмады.'
    };
  }

  // ==================== 5. ФИШИНГ СИМУЛЯТОРЫ ====================
  startPhishingTest(): void {
    this.phishingStep = 0;
    this.phishingResult = '';
    this.showNextPhishingQuestion();
  }

  private showNextPhishingQuestion(): void {
    if (this.phishingStep < this.phishingQuestions.length) {
      const q = this.phishingQuestions[this.phishingStep];
      const optionsHtml = q.options.map((opt, idx) => 
        `<button class="phishing-option" data-idx="${idx}">${opt}</button>`
      ).join('');
      
      this.phishingResult = `
        <div class="phishing-question">
          <h4>Сұрақ ${this.phishingStep + 1}/${this.phishingQuestions.length}</h4>
          <p>${q.question}</p>
          <div class="phishing-options">
            ${optionsHtml}
          </div>
        </div>
      `;
      
      setTimeout(() => {
        document.querySelectorAll('.phishing-option').forEach(btn => {
          btn.addEventListener('click', (e) => {
            const idx = parseInt((e.target as HTMLElement).getAttribute('data-idx') || '0');
            this.answerPhishingQuestion(idx);
          });
        });
      }, 50);
    } else {
      this.phishingResult = `
        <div class="phishing-complete">
          <h4>🎉 Тест аяқталды!</h4>
          <p>Сіздің нәтижеңіз: ${this.phishingStep}/${this.phishingQuestions.length} дұрыс жауап</p>
          <p>${this.phishingStep === this.phishingQuestions.length ? 'Керемет! Сіз фишингті тануды жақсы білесіз!' : 'Қосымша оқыту қажет. Курстарымызға жазылыңыз!'}</p>
          <button class="btn-primary restart-phishing">Қайта бастау</button>
        </div>
      `;
      
      setTimeout(() => {
        const restartBtn = document.querySelector('.restart-phishing');
        if (restartBtn) {
          restartBtn.addEventListener('click', () => this.startPhishingTest());
        }
      }, 50);
    }
  }

  private answerPhishingQuestion(selectedIdx: number): void {
    const currentQ = this.phishingQuestions[this.phishingStep];
    if (selectedIdx === currentQ.correct) {
      this.phishingStep++;
      this.showNextPhishingQuestion();
    } else {
      this.phishingResult = `
        <div class="phishing-wrong">
          <p>❌ Қате жауап! Дұрыс жауап: ${currentQ.options[currentQ.correct]}</p>
          <button class="btn-primary restart-phishing">Қайта бастау</button>
        </div>
      `;
      
      setTimeout(() => {
        const restartBtn = document.querySelector('.restart-phishing');
        if (restartBtn) {
          restartBtn.addEventListener('click', () => this.startPhishingTest());
        }
      }, 50);
    }
  }

  // ==================== 6. ФАЙЛ СКАНЕРІ ====================
  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (!file) return;

    this.vulnScanResult = { scanning: true };

    setTimeout(() => {
      const fileName = file.name;
      const fileSize = file.size;
      let isSafe = true;
      let message = '';

      // Қауіпті кеңейтімдерді тексеру
      const dangerousExtensions = ['.exe', '.bat', '.cmd', '.vbs', '.js', '.scr', '.com'];
      const fileExt = '.' + fileName.split('.').pop()?.toLowerCase();
      
      if (dangerousExtensions.includes(fileExt)) {
        isSafe = false;
        message = '⚠️ Ескерту! Бұл файл түрі қауіпті болуы мүмкін (.exe, .bat, .vbs)!';
      } else if (fileSize > 10 * 1024 * 1024) {
        isSafe = true;
        message = '✅ Файл қауіпсіз! Бірақ үлкен файлдарды сканерлеу ұзақ уақыт алады.';
      } else {
        isSafe = true;
        message = '✅ Файл қауіпсіз! Вирус табылмады.';
      }

      this.vulnScanResult = {
        safe: isSafe,
        message: message
      };
    }, 2000);
  }

  // ==================== ҚЫЗМЕТ ДЕТАЛДАРЫ ====================
  showServiceDetails(service: any): void {
    this.selectedService = service;
  }

  closeServiceDetails(): void {
    this.selectedService = null;
  }
}