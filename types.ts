
export interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  benefits: string;
}

export interface Testimonial {
  id: string;
  user: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  image: string;
  readTime: string;
}

export interface QuizState {
  skinType: string;
  concerns: string[];
  goals: string;
}

export interface RecommendationResult {
  routineName: string;
  description: string;
  steps: {
    title: string;
    action: string;
    productHint: string;
  }[];
  expertTip: string;
}
