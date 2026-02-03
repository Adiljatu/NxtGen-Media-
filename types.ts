
export interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  image: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
  stars: number;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: string;
}
