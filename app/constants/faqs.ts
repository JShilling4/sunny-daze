export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: "general" | "websites" | "seo" | "pricing" | "process";
}

export const faqs: Faq[] = [];

export const faqCategories: { id: Faq["category"]; label: string }[] = [];
