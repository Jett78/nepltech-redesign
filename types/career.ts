export interface Question {
  id?: string;
  text: string;
  careerId?: string;
  createdAt?: string;
  updatedAt?: string;
}
export interface Answers {
  id?: string;
  question: {
    text: string;
  };
  textAnswer: string;
}

export interface Applicant {
  id: string;
  name: string;
  email: string;
  phone: string;
  resumeUrl: string;
  coverLetter: string;
  careerId: string;
  appliedAt: string;
  status: "Pending" | "Accepted" | "Rejected" | string;
  isActive: boolean;
}

export interface Career {
  id?: string;
  title: string;
  jobDescription: string;
  jobRequirement: string;
  location: string;
  type: string;
  salary: string;
  createdAt?: string;
  updatedAt?: string;
  isActive: boolean;
  questions: Question[];
  applicants?: Applicant[];
}

export interface CareerApplication {
  name: string;
  email: string;
  phone: string;
  resumeUrl: string;
  coverLetter: string;
  careerId: string;
  salary: string;
  answers: {
    questionId: string;
    textAnswer: string;
  }[];
}
