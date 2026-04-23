import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {
  inputName = '';

  constructor(public auth: AuthService) {}

  login(): void {
    if (!this.inputName.trim()) return;

    this.auth.login(this.inputName);
    this.inputName = '';
  }
}