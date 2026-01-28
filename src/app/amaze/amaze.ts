import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Features } from "../features/features";
import { Footer } from "../footer/footer";
import { Nav } from "../nav/nav";

@Component({
  selector: 'app-amaze',
  imports: [NgFor, Footer, Nav],
  templateUrl: './amaze.html',
  styleUrl: './amaze.css',
})
export class Amaze {
  activeIndex = 0;
  data = [{
    title: 'cloud transformation,fast',
    description: 'Undertake cost-efficient TCO reduction with early predictions on cost-to-migrate with Amaze® identified blockers and remediations.'
  },
  {
    title: 'outcome-driven strategy',
    description: 'Leverage automation, managed services, and blueprint templates with Amaze® to build a powerful cloud infrastructure while ringing in cultural change.'
  },
  {
    title: 'cost efficiency at core',
    description: 'Undertake cost-efficient TCO reduction with early predictions on cost-to-migrate with Amaze® identified blockers and remediations.'
  }
  ];
  select(index: number) {
    this.activeIndex = index;
  }

}
