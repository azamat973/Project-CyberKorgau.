import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './team.html',
  styleUrls: ['./team.css']
})
export class TeamComponent {
  team = [
    {
      id: 1,
      name: 'Alipbek Azamat',
      role: 'Project Manager',
      icon: '👨‍💼',
      email: 'a.alipbek@cyberkorgau.kz',
      linkedin: '#',
      github: '#',
      // Unsplash суреті - нақты адамдардың орнына тегін суреттер
      photoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYFtKwbga8aaUUAj8ZxlMNHycQtJCRtLN0yA&s',
    },
    {
      id: 2,
      name: 'Daulet Konakbayev',
      role: 'Lead Developer',
      icon: '💻',
      email: 'd.konakbayev@cyberkorgau.kz',
      linkedin: '#',
      github: '#',
      photoUrl: 'https://img.freepik.com/premium-vector/man-professional-business-casual-young-avatar-icon-illustration_1277826-627.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
      id: 3,
      name: 'Bizhan Kanat',
      role: 'Security Analyst',
      icon: '🔒',
      email: 'b.kanat@cyberkorgau.kz',
      linkedin: '#',
      github: '#',
      photoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_PvbAK5vTLP_IhpH9BjKSYzRQLzf2nHepVvPSYoUuoA&s'
    },
    {
      id: 4,
      name: 'Abdulmukhit Nurkazy',
      role: 'UI/UX Designer',
      icon: '🎨',
      email: 'a.nurkazy@cyberkorgau.kz',
      linkedin: '#',
      github: '#',
      photoUrl: 'https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-861.jpg?semt=ais_hybrid&w=740&q=80'
    },
    {
      id: 5,
      name: 'Akbota Askarova',
      role: 'Content Writer',
      icon: '📝',
      email: 'a.askarova@cyberkorgau.kz',
      linkedin: '#',
      github: '#',
      photoUrl: ''
    },
    {
      id: 6,
      name: 'Bekzhanay Aitakhun',
      role: 'Marketing Lead',
      icon: '📢',
      email: 'b.aitakhun@cyberkorgau.kz',
      linkedin: '#',
      github: '#',
      photoUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0nlGp09hoF2gO-Q7Sv4BRI-fytpF2yJNRuEvOnFuLaw&s'
    }
  ];
}