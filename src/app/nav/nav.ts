import { Component } from '@angular/core';
import { NgIf } from "@angular/common";
import { ActivatedRoute, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [NgIf],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {
  isOpen = false;

  username: string = '';
  password: string = '';

  constructor(private route: ActivatedRoute) { }

}
