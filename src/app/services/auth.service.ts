import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  scans: any[];
  enrolledCourses: any[];
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser: User | null = null;
  
  constructor(private router: Router) {
    // Жергілікті storage-дан қолданушыны қайта жүктеу
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser = JSON.parse(savedUser);
    }
  }
  
  // Тіркелу
  register(name: string, email: string, password: string): { success: boolean; message: string } {
    const users = this.getAllUsers();
    
    if (users.find(u => u.email === email)) {
      return { success: false, message: 'Бұл email-мен тіркелген қолданушы бар!' };
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      name: name,
      email: email,
      password: password,
      createdAt: new Date(),
      scans: [],
      enrolledCourses: []
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    return { success: true, message: 'Тіркелу сәтті аяқталды!' };
  }
  
  // Кіру
  login(email: string, password: string): { success: boolean; message: string } {
    const users = this.getAllUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      this.currentUser = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return { success: true, message: 'Қош келдіңіз, ' + user.name + '!' };
    }
    
    return { success: false, message: 'Email немесе құпия сөз қате!' };
  }
  
  // Шығу
  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
  
  // Ағымдағы қолданушыны алу
  getCurrentUser(): User | null {
    return this.currentUser;
  }
  
  // Қолданушының кіру статусы
  isLoggedIn(): boolean {
    return this.currentUser !== null;
  }
  
  // Барлық қолданушыларды алу
  private getAllUsers(): User[] {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  }
  
  // Сканер нәтижесін сақтау
  saveScanResult(scanResult: any): void {
    if (this.currentUser) {
      this.currentUser.scans.push({
        ...scanResult,
        date: new Date()
      });
      this.updateUserInStorage();
    }
  }
  
  // Курсқа тіркелу
  enrollCourse(courseId: number, courseTitle: string): void {
    if (this.currentUser) {
      if (!this.currentUser.enrolledCourses.find(c => c.id === courseId)) {
        this.currentUser.enrolledCourses.push({
          id: courseId,
          title: courseTitle,
          enrolledDate: new Date(),
          progress: 0
        });
        this.updateUserInStorage();
      }
    }
  }
  
  // Жеке деректерді жаңарту
  updateUserProfile(name: string, email: string): void {
    if (this.currentUser) {
      this.currentUser.name = name;
      this.currentUser.email = email;
      this.updateUserInStorage();
    }
  }
  
  // Құпия сөзді өзгерту
  changePassword(oldPassword: string, newPassword: string): { success: boolean; message: string } {
    if (this.currentUser && this.currentUser.password === oldPassword) {
      this.currentUser.password = newPassword;
      this.updateUserInStorage();
      return { success: true, message: 'Құпия сөз сәтті өзгертілді!' };
    }
    return { success: false, message: 'Ескі құпия сөз қате!' };
  }
  
  // Жергілікті storage-ды жаңарту
  private updateUserInStorage(): void {
    if (this.currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      
      const users = this.getAllUsers();
      const index = users.findIndex(u => u.id === this.currentUser!.id);
      if (index !== -1) {
        users[index] = this.currentUser;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }
  }
}