import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProblemComponent } from './pages/problem/problem.component';
import { SolutionComponent } from './pages/solution/solution.component';
import { ServicesComponent } from './services/services';
import { CoursesComponent } from './pages/courses/courses.component';
import { TeamComponent } from './pages/team/team';
import { ContactComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { ProfileComponent } from './pages/auth/profile/profile.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'problem', component: ProblemComponent },
  { path: 'solution', component: SolutionComponent },
  { path: 'services', component: ServicesComponent, canActivate: [AuthGuard] }, // Тек тіркелгендер
  { path: 'courses', component: CoursesComponent },
  { path: 'team', component: TeamComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profile', component: ProfileComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];