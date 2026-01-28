import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterOutlet } from '@angular/router';
import { Home } from "../home/home";
import { Nav } from "../nav/nav";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [NgIf, Home, Nav],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  isOpen = false;

  username: string = '';
  password: string = '';

  constructor(private route: ActivatedRoute) { }


}
