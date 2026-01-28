import { NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, NgIf],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class login {

  protected readonly title = signal('login-page');

  username: string = '';
  password: string = '';
  errorMsg = ''

  constructor(private router: Router) { }


  getuser() {
    console.log('USERNAME:', this.username);
    console.log('PASSWORD:', this.password);

    if (
      this.username.trim() === 'yash' &&
      this.password.trim() === 'yash123'
    ) {
      this.router.navigate(['/header']);
      this.errorMsg = '';
      // this.router.navigate(['/dashboard']); // optional
    } else {
      this.errorMsg = 'Invalid username or password ❌';
    }
  }
}
