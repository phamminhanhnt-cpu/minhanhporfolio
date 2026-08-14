export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  brand: string;
  category: string;
  coverImage: string;
  galleryImages: string[];
  shortDescription: string;
  inspiration: string;
  bigIdea: {
    slogan: string;
    concept: string;
  };
  insight: {
    customerInsight: string;
    targetCustomer: {
      age: string;
      demographics: string;
      lifestyle: string;
      behavior: string;
    };
  };
  marketingMix: {
    product: string;
    price: string;
    place: string;
    promotion: string;
  };
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  logo: string;
  shortSummary: string;
  tasks: string[];
  details: {
    contentPlan: string;
    facebookTikTokWork: string;
    customerConsulting: string;
    keyAchievements: string[];
  };
}

export interface EducationInfo {
  university: string;
  major: string;
  period: string;
  gpaStatus: string;
  certifications: {
    title: string;
    issuer: string;
    detail: string;
    icon: string;
  }[];
  keyCourses: string[];
}
