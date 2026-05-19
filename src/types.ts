/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TreatmentCategory = 'medical' | 'beauty' | 'alternative';

export type TargetArea = 'face' | 'body' | 'mind';

export interface Treatment {
  id: string;
  name: string;
  category: TreatmentCategory;
  target: TargetArea;
  shortDescription: string;
  longDescription: string;
  duration: string; // e.g. "45 mins"
  downtime: string; // e.g. "None" or "1-2 days"
  painLevel: 'None' | 'Very Mild' | 'Mild' | 'Moderate';
  benefits: string[];
  imageUrl: string;
}

export interface Practitioner {
  id: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
  avatarUrl: string;
  rating: number;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  treatment: string;
  date: string;
  text: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  summary: string;
  content: string;
  imageUrl: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  type: 'single' | 'multiple';
  options: {
    value: string;
    label: string;
    categoryWeight?: { [key in TreatmentCategory]?: number };
    treatmentWeight?: { [treatmentId: string]: number };
  }[];
}
