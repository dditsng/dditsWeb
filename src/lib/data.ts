import {
  Server,
  CloudCog,
  ShieldCheck,
  Bot,
  Laptop,
  MessagesSquare,
  type LucideIcon,
  Briefcase,
  BookUser,
} from "lucide-react";

export interface Service {
  id: number;
  icon: LucideIcon;
  iconName: string;
  title: string;
  description: string;
  specifics: string[];
}

export const services: Service[] = [
  {
    id: 1,
    icon: Server,
    iconName: "Server",
    title: "Managed IT Services",
    description: "Proactive IT management and support to keep your business running smoothly. We handle everything from network monitoring to helpdesk support.",
    specifics: ["24/7 Monitoring", "Helpdesk Support", "Network Security", "Vendor Management"],
  },
  {
    id: 2,
    icon: CloudCog,
    iconName: "CloudCog",
    title: "Cloud Solutions",
    description: "Leverage the power of the cloud with our expert services, including migration, management, and optimization for platforms like AWS and Azure.",
    specifics: ["Cloud Migration", "Infrastructure as a Service", "Disaster Recovery", "Cloud Backup"],
  },
  {
    id: 3,
    icon: ShieldCheck,
    iconName: "ShieldCheck",
    title: "Cybersecurity",
    description: "Protect your business from evolving threats with our comprehensive cybersecurity services, from risk assessments to incident response.",
    specifics: ["Threat Detection", "Vulnerability Scanning", "Security Audits", "Employee Training"],
  },
  {
    id: 4,
    icon: Bot,
    iconName: "Bot",
    title: "IT Consulting",
    description: "Strategic IT guidance to help you make informed technology decisions and align your IT infrastructure with your business goals.",
    specifics: ["IT Strategy", "Digital Transformation", "Technology Roadmaps", "Project Management"],
  },
  {
    id: 5,
    icon: Laptop,
    iconName: "Laptop",
    title: "Hardware & Software Procurement",
    description: "Streamline your procurement process with our expert assistance in sourcing the right hardware and software for your needs at competitive prices.",
    specifics: ["Vendor Negotiation", "License Management", "Asset Tracking", "Deployment"],
  },
  {
    id: 6,
    icon: MessagesSquare,
    iconName: "MessagesSquare",
    title: "Unified Communications",
    description: "Integrate your communication channels, including voice, video, and messaging, into a single, efficient platform to enhance collaboration.",
    specifics: ["VoIP Solutions", "Video Conferencing", "Team Messaging", "Contact Center"],
  },
  {
    id: 7,
    icon: BookUser,
    iconName: "BookUser",
    title: "CAC Company Registration",
    description: "Navigate the complexities of company registration with the Corporate Affairs Commission (CAC). We ensure a smooth and compliant setup for your business.",
    specifics: ["Name Reservation", "Document Preparation", "Certificate of Incorporation", "Post-Incorporation Support"],
  },
  {
    id: 8,
    icon: Briefcase,
    iconName: "Briefcase",
    title: "Business Consultancy",
    description: "Expert advice to drive business growth. Our consultancy services cover strategy, market analysis, and operational efficiency to help you succeed.",
    specifics: ["Business Planning", "Market Research", "Financial Modeling", "Process Improvement"],
  },
];

export interface FAQ {
    id: string;
    question: string;
    answer: string;
}

export const faqs: FAQ[] = [
    {
        id: "faq-1",
        question: "What kind of businesses do you support?",
        answer: "We support businesses of all sizes, from small startups to large enterprises, across various industries. Our solutions are scalable and tailored to meet your specific needs.",
    },
    {
        id: "faq-2",
        question: "How quickly can you respond to an IT issue?",
        answer: "Our response times are among the best in the industry. For critical issues, we offer immediate support. Our standard helpdesk support typically responds within 15 minutes during business hours.",
    },
    {
        id: "faq-3",
        question: "Do you offer custom IT solutions?",
        answer: "Yes, absolutely. We understand that every business is unique. We work closely with you to understand your challenges and goals to develop a custom IT strategy and solution that fits your budget and requirements.",
    },
    {
        id: "faq-4",
        question: "How do you ensure our data is secure?",
        answer: "Data security is our top priority. We implement a multi-layered security approach that includes firewalls, encryption, regular security audits, and employee training to protect your data from all angles.",
    },
    {
        id: "faq-5",
        question: "What are your pricing models?",
        answer: "We offer flexible pricing models to suit different needs. This includes fixed-fee monthly plans for managed services, project-based pricing for consulting, and hourly rates for ad-hoc support. Contact us for a custom quote.",
    }
];
