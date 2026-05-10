import { JSX } from "react";

export type Project = {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  mainImage: string;  
  gallery?: string[]; 
};

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  images: string[];
}

export type Achievement = {
  title: string;
  org: string;
  date: string;
  description: string;
  icon: JSX.Element;
  images: string[];
  certificate: string;
};