import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { Header } from "../header/header";
import { App } from "../app";
import { login } from '../login/login';
import { Nav } from "../nav/nav";

@Component({
  selector: 'app-platform',
  imports: [Footer, Nav],
  templateUrl: './platform.html',
  styleUrl: './platform.css',
})
export class Platform {

}
