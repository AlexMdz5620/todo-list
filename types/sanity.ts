export interface Service {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface Pricing {
  _id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  isPopular: boolean;
  buttonText: string;
  maxTasks: number;
}
