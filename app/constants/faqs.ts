export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: "general" | "services" | "pricing" | "process";
}

export const faqs: Faq[] = [];
