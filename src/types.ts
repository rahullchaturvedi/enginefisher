export interface Product {
  id: string;
  name: string;
  partNumber: string;
  category: string;
  compatibility: string;
  description: string;
  warranty: string;
  specifications: { key: string; value: string }[];
}

export interface Franchise {
  id: string;
  name: string;
  city: string;
  state: string;
  imageSeed: string; // Used to seed consistent placeholder images
  authorizedBadge: string;
}

export interface Testimonial {
  id: string;
  author: string;
  businessType: 'Dealer' | 'Distributor' | 'Franchise Partner';
  location: string;
  quote: string;
  rating: number;
}

export interface InquiryFormInput {
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  city: string;
  state: string;
  businessType: string;
  experience: string;
  message: string;
  securityMathAnswer: string;
}

export interface Lead {
  id: string;
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  city: string;
  state: string;
  businessType: string;
  experience: string;
  message: string;
  createdAt: string;
  status?: 'New' | 'Contacted' | 'Follow Up Required' | 'Converted' | 'Closed';
}
