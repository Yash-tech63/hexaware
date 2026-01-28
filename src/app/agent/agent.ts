import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Nav } from "../nav/nav";
import { Features } from "../features/features";
import { Footer } from "../footer/footer";

@Component({
  selector: 'app-agent',
  imports: [NgFor, Nav, NgIf, Footer],
  templateUrl: './agent.html',
  styleUrl: './agent.css',
})
export class Agent {
  active = 0
  data = [{
    title: 'connect',
    description: 'Pre‑built connectors integrate with your systems of record and engagement—CRM, ITSM, knowledge tools, file stores, data platforms, telephony, and collaboration.'
  },
  {
    title: 'Coordinate',
    description: 'A multi‑agent runtime routes work to the right specialists (retrievers, planners, reasoners, tool users) with contextual retrieval, policy‑aware tool use, and shared memory.'
  },
  {
    title: 'Control',
    description: 'Enterprise‑grade controls—including role‑based access, privacy filters, audit trails, and observability—keep agents aligned to compliance and performance KPIs.'
  },
  {
    title: 'Continuously improve',
    description: 'Built‑in evaluation, human feedback, and analytics help you tune prompts, tools, and policies across use cases.'
  }
  ]
  select(index: number) {
    this.active = index
  }
  activeIndex: number | null = null;

  features = [
    {
      title: 'Multi-Agent Orchestration',
      description:
        'Coordinate specialist agents (retrievers, planners, tool users) with policy-aware routing and shared context, so work moves smoothly from question to action.'
    },
    {
      title: 'Contextual Retrieval (RAG)',
      description:
        'Ground agent decisions in enterprise knowledge using retrieval-augmented generation for accurate and contextual responses.'
    },
    {
      title: 'Guardrails & Observability',
      description:
        'Built-in controls, monitoring, and logs to ensure safe, reliable, and explainable AI agent behavior.'
    },
    {
      title: 'Pre-Built Connectors & Tool Use',
      description:
        'Out-of-the-box integrations with enterprise systems, APIs, and tools for faster agent deployment.'
    },
    {
      title: 'KPI Instrumentation & Reporting',
      description:
        'Track performance, outcomes, and efficiency of agents using real-time KPIs and dashboards.'
    },
    {
      title: 'Audit & Traceability',
      description:
        'End-to-end traceability of agent actions for governance, audits, and compliance.'
    },
    {
      title: 'Privacy & Compliance Controls',
      description:
        'Enterprise-grade privacy, security, and regulatory compliance baked into every agent workflow.'
    }
  ];

  toggle(index: number) {
    this.activeIndex = this.activeIndex === index ? null : index;
  }
}


