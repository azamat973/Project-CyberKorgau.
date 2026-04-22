import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  errorMessage: string = '';
  successMessage: string = '';
  showPassword: boolean = false;
  
  constructor(private authService: AuthService, private router: Router) {}
  
  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    if (!this.name || !this.email || !this.password) {
      this.errorMessage = 'Барлық өрістерді толтырыңыз!';
      return;
    }
    
    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Құпия сөздер сәйкес келмейді!';
      return;
    }
    
    if (this.password.length < 6) {
      this.errorMessage = 'Құпия сөз кемінде 6 таңбадан тұруы керек!';
      return;
    }
    
    const result = this.authService.register(this.name, this.email, this.password);
    
    if (result.success) {
      this.successMessage = result.message;
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 2000);
    } else {
      this.errorMessage = result.message;
    }
  }
  
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }
}