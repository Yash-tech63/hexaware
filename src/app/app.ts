import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  protected readonly title = signal('login-page');

  username: string = '';
  password: string = '';

  constructor(private router: Router) { }


  getuser() {
    console.log('USERNAME:', this.username);
    console.log('PASSWORD:', this.password);

    if (
      this.username.trim() === 'yash' &&
      this.password.trim() === 'yash123'
    ) {
      this.router.navigate(['/header']);
    } else {
      alert('invalid user');
    }
  }
}
