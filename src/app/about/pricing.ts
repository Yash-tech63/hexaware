import { Component } from '@angular/core';
import { Nav } from "../nav/nav";
import { NgFor, NgIf } from '@angular/common';
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-pricing',
  imports: [Nav, NgIf, NgFor, Footer],
  templateUrl: './pricing.html',
  styleUrl: './pricing.css',
})
export class Pricing {

  pricingModels = [
    {
      plan: "Data, Analytics & AI",
      description:
        "Advanced data engineering, analytics platforms, and AI/ML solutions for intelligent decision-making.",
      features: [
        "Data engineering & pipelines",
        "AI/ML model development",
        "Predictive & prescriptive analytics",
        "Real-time dashboards"
      ],
      pricing: {
        starting: "₹20–40 Lakhs (foundation setup)",
        enterprise: "₹50 Lakhs – ₹2 Crore",
        billing: "Project / Managed services"
      }
    },
    {
      plan: "Application Modernization",
      description:
        "Modernize legacy applications using cloud-native, microservices, and DevOps practices.",
      features: [
        "Legacy application assessment",
        "Microservices architecture",
        "Containerization (Docker/Kubernetes)",
        "DevOps automation"
      ],
      pricing: {
        starting: "₹30–60 Lakhs",
        enterprise: "Custom (based on app complexity)",
        billing: "Project-based"
      }
    },
    {
      plan: "Cybersecurity Services",
      description:
        "Enterprise-grade cybersecurity solutions to protect infrastructure, applications, and data.",
      features: [
        "Threat detection & response",
        "Security operations (SOC)",
        "Compliance & risk management",
        "Vulnerability assessment"
      ],
      pricing: {
        starting: "₹10–25 Lakhs",
        enterprise: "Custom (based on risk & scale)",
        billing: "Monthly / Annual"
      }
    },
    {
      plan: "Enterprise Automation & RPA",
      description:
        "Intelligent automation using RPA and AI to streamline enterprise operations.",
      features: [
        "Process discovery & automation",
        "RPA bot development",
        "AI-driven workflow orchestration",
        "Continuous optimization"
      ],
      pricing: {
        starting: "₹15–35 Lakhs",
        enterprise: "Outcome-based pricing available",
        billing: "Project / Pay-per-use"
      }
    },
    {
      plan: "Digital Experience & UX",
      description:
        "Design and optimization of user experiences across web, mobile, and enterprise platforms.",
      features: [
        "UX/UI design & research",
        "Customer journey mapping",
        "Front-end engineering",
        "Accessibility & performance optimization"
      ],
      pricing: {
        starting: "₹8–20 Lakhs",
        enterprise: "Custom (based on scope)",
        billing: "Project-based"
      }
    },

    {
      plan: "Managed Services",
      description:
        "24×7 support & monitoring of IT infrastructure, apps, & cloud services.",
      features: [
        "Infrastructure monitoring",
        "Helpdesk & support",
        "Cybersecurity & compliance",
        "Performance optimization"
      ],
      pricing: {
        starting: "₹1,500 / user/month",
        enterprise: "Custom (based on users & SLAs)",
        billing: "Monthly / Annual subscription"
      }
    },
    {
      plan: "Outcome-Based Engagement",
      description:
        "Pay based on business outcomes (e.g., efficiency gains, uptime, ROI).",
      features: [
        "AI automation cost savings",
        "Service Level Outcome guarantees",
        "Performance & business KPIs"
      ],
      pricing: {
        model: "Custom pricing (based on KPIs & ROI targets)",
        billing: "Quarterly / Annual"
      }
    },
    {
      plan: "Cloud Transformation & Optimization",
      description:
        "Cloud consulting, migration, cost optimization & managed cloud services.",
      features: [
        "Cloud architecture & strategy",
        "Migration & modernization",
        "FinOps cost optimization",
        "Managed cloud operations"
      ],
      pricing: {
        starting: "Custom (depends on cloud estate)",
        note: "FinOps frameworks maximize cost efficiency",
        billing: "Project + Usage cost"
      }
    },
    {
      plan: "Digital & Software Engineering",
      description:
        "Custom software, portals, digital products, & experience platforms.",
      features: [
        "Product design & development",
        "QA & testing",
        "DevOps & CI/CD",
        "AI-embedded features"
      ],
      pricing: {
        model: "Project cost (based on story points/time & materials)",
        billing: "Milestone / Time & Material"
      }
    }
  ];
  partners = [
    {
      name: 'Databricks',
      image: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec',
      category: 'Data & AI'
    },
    {
      name: 'Adobe',
      image: 'https://images.unsplash.com/photo-1611162616475-46b635cb6868',
      category: 'Digital Experience'
    },
    {
      name: 'DataRobot',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
      category: 'AI & ML'
    },
    {
      name: 'AWS',
      image: 'https://images.unsplash.com/photo-1606248897732-2c5ffe759c04',
      category: 'Cloud'
    },
    {
      name: 'Duck Creek Technologies',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
      category: 'Insurance Tech'
    },
    {
      name: 'Backbase',
      image: 'https://images.unsplash.com/photo-1523961131990-5ea7c61b2107',
      category: 'Digital Banking'
    },
    {
      name: 'Microsoft Azure',
      image: 'https://images.unsplash.com/photo-1618477247222-acbdb0e159b3',
      category: 'Cloud'
    },
    {
      name: 'Google Cloud',
      image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7',
      category: 'Cloud'
    },
    {
      name: 'ServiceNow',
      image: 'https://images.unsplash.com/photo-1556155092-8707de31f9c4',
      category: 'ITSM'
    },
    {
      name: 'Snowflake',
      image: 'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead',
      category: 'Data Platform'
    },
    {
      name: 'Salesforce',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71',
      category: 'CRM'
    },
    {
      name: 'SAP',
      image: 'https://media.istockphoto.com/id/1451953518/photo/night-photograph-of-the-largest-paper-production-industry-in-scandinavia.webp?a=1&b=1&s=612x612&w=0&k=20&c=6smpmg7stZffhW1Ty9fDextJaCfvNELct5Fj1sLW9gI=',
      category: 'Enterprise Software'
    },
    {
      name: 'Oracle',
      image: 'https://images.unsplash.com/photo-1556740749-887f6717d7e4',
      category: 'Database & ERP'
    },
    {
      name: 'UiPath',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475',
      category: 'Automation'
    },
    {
      name: 'Workday',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0',
      category: 'HR Tech'
    }
  ];
  esgData = [
    {
      type: 'Environmental',
      image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231',
      description:
        'Our ESG strategy drives our goal of net-zero emissions by 2040 through clean energy adoption, sustainable infrastructure, and smart resource management.',
      points: [
        'Net-zero carbon emissions target by 2040',
        'Renewable energy usage across facilities',
        'Energy-efficient data centers and offices',
        'Water conservation and waste reduction programs',
        'Green IT and sustainable procurement practices'
      ]
    },
    {
      type: 'Social',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d',
      description:
        'From digital skilling to inclusive hiring and community action, our people-first approach reinforces social responsibility and enables ESG best practices globally.',
      points: [
        'Inclusive hiring and equal opportunity programs',
        'Continuous learning and digital upskilling',
        'Employee well-being, safety, and mental health',
        'Community development and CSR initiatives',
        'Diversity, equity, and inclusion (DEI) focus'
      ]
    },
    {
      type: 'Governance',
      image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786',
      description:
        'Strong governance frameworks ensure ethical conduct, transparency, and accountability across all business operations.',
      points: [
        'Robust corporate governance framework',
        'Data privacy and information security controls',
        'Regulatory compliance and risk management',
        'Ethical AI and responsible technology use',
        'Audit, traceability, and transparent reporting'
      ]
    }
  ];
}
