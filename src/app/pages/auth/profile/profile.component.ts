import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService, User } from '../../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  user: User | null = null;
  editMode: boolean = false;
  newName: string = '';
  newEmail: string = '';
  oldPassword: string = '';
  newPassword: string = '';
  confirmNewPassword: string = '';
  message: string = '';
  messageType: string = '';
  
  constructor(private authService: AuthService, private router: Router) {
    this.user = this.authService.getCurrentUser();
    if (!this.user) {
      this.router.navigate(['/login']);
    } else {
      this.newName = this.user.name;
      this.newEmail = this.user.email;
    }
  }
  
  toggleEditMode(): void {
    this.editMode = !this.editMode;
    this.message = '';
  }
  
  updateProfile(): void {
    if (!this.newName || !this.newEmail) {
      this.showMessage('Барлық өрістерді толтырыңыз!', 'error');
      return;
    }
    
    this.authService.updateUserProfile(this.newName, this.newEmail);
    this.user = this.authService.getCurrentUser();
    this.editMode = false;
    this.showMessage('Профиль сәтті жаңартылды!', 'success');
  }
  
  changePassword(): void {
    if (!this.oldPassword || !this.newPassword) {
      this.showMessage('Ескі және жаңа құпия сөзді енгізіңіз!', 'error');
      return;
    }
    
    if (this.newPassword !== this.confirmNewPassword) {
      this.showMessage('Жаңа құпия сөздер сәйкес келмейді!', 'error');
      return;
    }
    
    if (this.newPassword.length < 6) {
      this.showMessage('Жаңа құпия сөз кемінде 6 таңбадан тұруы керек!', 'error');
      return;
    }
    
    const result = this.authService.changePassword(this.oldPassword, this.newPassword);
    
    if (result.success) {
      this.showMessage(result.message, 'success');
      this.oldPassword = '';
      this.newPassword = '';
      this.confirmNewPassword = '';
    } else {
      this.showMessage(result.message, 'error');
    }
  }
  
  logout(): void {
    this.authService.logout();
  }
  
  private showMessage(msg: string, type: string): void {
    this.message = msg;
    this.messageType = type;
    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}