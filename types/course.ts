import { Tutor } from "./tutor";

//Common Base Types
export interface BaseEntity {
  id?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseEligibility extends BaseEntity {
  title: string;
  courseId?: string;
}

export interface CourseFeature extends BaseEntity {
  title: string;
  courseId?: string;
}

export interface CourseSyllabus extends BaseEntity {
  topic: string;
  chapter: string[];
  courseId?: string;
}

export interface Course extends BaseEntity {
  title: string;
  slug?: string;
  image: string;
  banner: string;
  order?: string;
  duration: string;
  price?: string;
  markedPrice: string;
  description: string;
  tutorId: string;
  startDate: string[];
  eligibility: CourseEligibility[];
  coursefeature: CourseFeature[];
  syllabus: CourseSyllabus[];
  tutor?: Tutor;
}

export interface Student extends BaseEntity {
  name: string;
  phone: string;
  email: string;
  course: string;
  address: string;
  message: string;
  startDate: string;
  appliedAt?: string;
}
