export type PageRoute = 
  | '/'
  | '/about'
  | '/gallery'
  | '/destinations'
  | '/destinations/sundarban'
  | '/destinations/chardham'
  | '/destinations/kerala'
  | '/destinations/rajasthan'
  | '/destinations/himachal-pradesh'
  | '/destinations/nepal'
  | '/contact';

export type DestinationCategory = 'Domestic' | 'International';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  category: DestinationCategory;
  stateOrCountry: string;
  tagline: string;
  heroImage: string;
  thumbnailImage: string;
  posterImage?: string;
  featuredPrice?: string;
  festivalPackage?: {
    title: string;
    bengaliTitle?: string;
    duration: string;
    price: string;
    priceSubtitle: string;
    travelDates: string;
    tagline: string;
    transport: string;
    hotelStay: string;
    meals: string;
    safari: string;
    menuHighlight: string;
    posterImage: string;
    phones: string[];
    email: string;
    branches: string[];
  };
  overviewPlaceholder: string;
  highlightsPlaceholder: string[];
  itineraryPlaceholder: {
    day: string;
    title: string;
    description: string;
  }[];
  packageTypesPlaceholder: string[];
  inclusionsPlaceholder: string[];
  exclusionsPlaceholder: string[];
  faqPlaceholder: {
    question: string;
    answer: string;
  }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'India' | 'Mountains' | 'Beaches' | 'Nature' | 'Culture' | 'Travel Experiences';
  location: string;
  imageUrl: string;
  altText: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  travelersCount: number | '';
  preferredDate: string;
  returnDate: string;
  destination: string;
  adultsCount: number | '';
  childrenCount: number | '';
  tourType: string;
  message: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}
