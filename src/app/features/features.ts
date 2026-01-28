import { Component } from '@angular/core';
import { Nav } from "../nav/nav";
import { NgFor } from '@angular/common';
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-features',
  imports: [Nav, NgFor, Footer],
  templateUrl: './features.html',
  styleUrl: './features.css',
})
export class Features {




  industries = [
    {
      name: 'Banking & Financial Services',
      image:
        'https://images.unsplash.com/photo-1565372195458-9de0b320ef04',
      desc: 'Secure, compliant, and AI-driven digital banking solutions.'
    },
    {
      name: 'Healthcare & Life Sciences',
      image: 'https://media.istockphoto.com/id/1498161393/photo/a-diverse-group-of-businessmen-and-colleagues-walking-together-by-their-workplace-showcasing.jpg?s=612x612&w=0&k=20&c=hW-xcJ7J9n0oj9r691AFiExNmXY5boeIASseyi99W2w=',
      desc: 'Data-driven healthcare transformation and patient-centric systems.'
    },
    {
      name: 'Retail & Consumer',
      image:
        'https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d',
      desc: 'Personalized customer experiences powered by AI.'
    },
    {
      name: 'Manufacturing',
      image:
        'https://images.unsplash.com/photo-1581090700227-1e37b190418e',
      desc: 'Smart factories with intelligent automation.'
    },
    {
      name: 'Telecommunications',
      image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc',
      desc: 'AI-enabled networks, customer engagement, and 5G-ready platforms.'
    },
    {
      name: 'Insurance',
      image: 'https://media.istockphoto.com/id/1253423510/photo/insurance.webp?a=1&b=1&s=612x612&w=0&k=20&c=Jm26JV-wbgjH5ORG-aUSuZ-kSKJ8t9yEgOLVxIGHaFs=',
      desc: 'Intelligent claims processing, fraud detection, and digital policy management.'
    },
    {
      name: 'Travel & Hospitality',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      desc: 'Personalized travel experiences and AI-driven service optimization.'
    },
    {
      name: 'Energy & Utilities',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231',
      desc: 'Smart grids, predictive analytics, and sustainable energy solutions.'
    },
    {
      name: 'Education & EdTech',
      image: 'https://media.istockphoto.com/id/908303910/photo/blackboard-school-education-concept.jpg?s=1024x1024&w=is&k=20&c=weMU9R79wUdzRfAn2D644bhXlZwhD0qBBXtU4ArWt1A=',
      desc: 'Digital learning platforms, analytics, and AI-powered education solutions.'
    },
    {
      name: 'Media & Entertainment',
      image: 'https://images.unsplash.com/photo-1517602302552-471fe67acf66',
      desc: 'Content personalization, audience analytics, and digital media platforms.'
    },
    {
      name: 'Logistics & Supply Chain',
      image: 'https://media.istockphoto.com/id/838544670/photo/many-containers.webp?a=1&b=1&s=612x612&w=0&k=20&c=tO7Cv0kjwpY4-u4Trns15xxG9AiT5L_cPh8qAsJ30vQ=',
      desc: 'End-to-end supply chain visibility with AI-driven optimization.'
    },
    {
      name: 'Public Sector & Government',
      image: 'https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba',
      desc: 'Citizen-centric digital services and secure e-governance platforms.'
    }
  ]
};





