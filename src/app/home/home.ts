import { NgFor, NgStyle } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-home',
  imports: [FormsModule, NgFor, NgStyle, Footer],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {

  activeIndex = 0;

  data = [
    {
      title: 'Transition to a product-based approach',
      image: 'https://d28y8cu0ilslnd.cloudfront.net/wp-content/uploads/2024/01/1_Journey_Transitioning.jpg',
      description: 'Move from a project-based to product-based approach and elevate digital experiences.'
    },
    {
      title: 'Achieve seamless cloud migration',
      image: 'https://d28y8cu0ilslnd.cloudfront.net/wp-content/uploads/2024/01/2_Journey_Achieving.jpg',
      description: 'Eliminate business disruption during migration with Amaze® technology.'
    },
    {
      title: 'Unlock potential with data & AI',
      image: 'https://d28y8cu0ilslnd.cloudfront.net/wp-content/uploads/2024/01/3_Journey_Unlocking.jpg',
      description: 'Establish a strong data foundation and harness AI for transformation.'
    },
    {
      title: 'Optimize business processes',
      image: 'https://d28y8cu0ilslnd.cloudfront.net/wp-content/uploads/2024/01/5_Journey_Optimizing.jpg',
      description: 'Gain fresh insights into your processes to identify and resolve points of friction.'
    },
    {
      title: 'Improve infrastructure management',
      image: 'https://d28y8cu0ilslnd.cloudfront.net/wp-content/uploads/2024/01/4_Journey_Improving.jpg',
      description: 'Do away with outdated infrastructure and utilize our comprehensive automation platform.'
    }
  ];

  select(index: number) {
    this.activeIndex = index;
  }
  getStyle(i: number) {
    const diff = i - this.activeIndex;
    return {
      Zindex: 10 - i,
      transform: `translateX(${i * 10}px) translateY(${Math.abs(diff) * 18}px) scale(${1 - Math.abs(diff) * 0.08})`,
      opacity: diff < 0 ? 0.25 : 1
    };
  }
}