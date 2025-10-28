import { Address, Property, TestimonialCard } from "./type";
import bed from "../../../public/assets/bed.png";
import bath from "../../../public/assets/bath.png";
import size from "../../../public/assets/size.svg";
import feature1 from "../../../public/assets/icons/feature1.png";
import feature2 from "../../../public/assets/icons/feature2.png";
import feature3 from "../../../public/assets/icons/feature3.png";
import feature4 from "../../../public/assets/icons/feature4.png";
import feature5 from "../../../public/assets/icons/feature5.png";
import feature6 from "../../../public/assets/icons/feature6.png";
import feature7 from "../../../public/assets/icons/feature7.png";
import feature8 from "../../../public/assets/icons/feature8.png";
import feature9 from "../../../public/assets/icons/feature9.png";
import feature10 from "../../../public/assets/icons/feature10.png";
// Import all s (inactive) icons
import s1 from '../../../public/assets/icons/s1.png';
import s2 from '../../../public/assets/icons/s2.png';
import s3 from '../../../public/assets/icons/s3.png';
import s4 from '../../../public/assets/icons/s4.png';
import s5 from '../../../public/assets/icons/s5.png';
import s6 from '../../../public/assets/icons/s6.png';
import s7 from '../../../public/assets/icons/s7.png';
import s8 from '../../../public/assets/icons/s8.png';
import s9 from '../../../public/assets/icons/s9.png';
import s10 from '../../../public/assets/icons/s10.png';
import s11 from '../../../public/assets/icons/s11.png';

// Import all a (active) icons
import a1 from '../../../public/assets/icons/a1.png';
import a2 from '../../../public/assets/icons/a2.png';
import a3 from '../../../public/assets/icons/a3.png';
import a4 from '../../../public/assets/icons/a4.png';
import a5 from '../../../public/assets/icons/a5.png';
import a6 from '../../../public/assets/icons/a6.png';
import a7 from '../../../public/assets/icons/a7.png';
import a8 from '../../../public/assets/icons/a8.png';
import a9 from '../../../public/assets/icons/a9.png';
import a10 from '../../../public/assets/icons/a10.png';
import a11 from '../../../public/assets/icons/a10.png';

export const propertyType = [
  { key: "house" as const, label: "House" },
  { key: "land" as const, label: "Land" },
  { key: "apartment" as const, label: "Apartment" },
  { key: "Town house" as const, label: "Town House" },
  { key: "vila" as const, label: "Vila" },
  { key: "acreage" as const, label: "Acreage" },
];
export const facilities = [
  { key: "Pet-friendly" as const, label: "Pet-friendly" },
  { key: "Parking" as const, label: "Parking" },
  { key: "Private Pool" as const, label: "Private Pool" },
  { key: "Gym / Fitness Center" as const, label: "Gym / Fitness Center" },
  { key: "Garden / Outdoor Space" as const, label: "Garden / Outdoor Space" },
  { key: "24/7 Security" as const, label: "24/7 Security" },
];

export const allAddresses: Address[] = [
  { id: 1, address: "Eshelby Drive, Cranbrook", type: "street" },
  { id: 2, address: "2-6 Eshelby Dr, Cannonvale", type: "address" },
  { id: 3, address: "59/3 Eshelby Drive Cannonvale", type: "address" },
  { id: 4, address: "123 Main Street, Springfield", type: "address" },
  { id: 5, address: "456 Oak Avenue, Riverside", type: "street" },
  { id: 6, address: "789 Pine Road, Hillside", type: "street" },
];
export const properties: Property[] = [
  {
    id: 1,
    name: "Maple Grove Garden House",
    location: "New York, USA",
    price: 280,
    area: 2500,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 07",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "2500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "Experience modern living with high-end finishes, including wood-style flooring, sleek Whirlpool stainless steel appliances, and premium amenities designed for comfort and convenience. Enjoy a sophisticated urban lifestyle in a prime location with easy access to dining, entertainment, and business hubs.",
    bedrooms: 7,
    bathrooms: 4,
    size: "2500sft",
    yearBuilt: 2018,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "Maple Grove District, New York, USA",
    rating: 4.6,
    reviews: 28,
  },
  {
    id: 2,
    name: "Riverside Retreat",
    location: "Brooklyn, New York",
    price: 350,
    area: 1200,
    images: [
      "/assets/images/house-2.jpg",
      "/assets/images/house-1.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "Experience modern living with high-end finishes, including wood-style flooring, sleek Whirlpool stainless steel appliances, and premium amenities designed for comfort and convenience. Enjoy a sophisticated urban lifestyle in a prime location with easy access to dining, entertainment, and business hubs.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2018,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "456 River Rd, Brooklyn, NY 11201",
    rating: 4.8,
    reviews: 31,
  },
  {
    id: 3,
    name: "Urban Loft",
    location: "Manhattan, New York",
    price: 420,
    area: 950,
    images: [
      "/assets/images/house-3.jpg",
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: true,
    description:
      "A modern urban loft with industrial design elements and high-end finishes.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2020,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "789 Urban St, Manhattan, NY 10002",
    rating: 4.7,
    reviews: 42,
  },
  {
    id: 4,
    name: "Suburban Haven",
    location: "Queens, New York",
    price: 320,
    area: 1100,
    images: [
      "/assets/images/house-4.jpg",
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A peaceful suburban home with spacious rooms and a beautiful backyard.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2012,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "321 Suburban Dr, Queens, NY 11375",
    rating: 4.3,
    reviews: 18,
  },
  {
    id: 5,
    name: "City View Apartment",
    location: "Manhattan, New York",
    price: 480,
    area: 750,
    images: [
      "/assets/images/house-3.jpg",
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A luxurious apartment with panoramic city views and premium amenities.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2019,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "555 City View Ave, Manhattan, NY 10003",
    rating: 4.9,
    reviews: 56,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
  {
    id: 6,
    name: "Garden Oasis",
    location: "Bronx, New York",
    price: 260,
    area: 900,
    images: [
      "/assets/images/house-1.jpg",
      "/assets/images/house-2.jpg",
      "/assets/images/house-3.jpg",
      "/assets/images/house-4.jpg",
      "/assets/images/house-5.jpg",
    ],
    features: [
      {
        name: "Bed- 04",
        icon: bed,
      },
      {
        name: "Bathroom- 04",
        icon: bath,
      },
      {
        name: "6500sft",
        icon: size,
      },
    ],
    isFavorite: false,
    description:
      "A tranquil property surrounded by lush gardens and peaceful scenery.",
    bedrooms: 4,
    bathrooms: 4,
    size: "6500sft",
    yearBuilt: 2014,
    amenities: [
      {
        name: "Swimming Pool",
        icon: feature1,
      },
      {
        name: "Gym & Fitness Center",
        icon: feature2,
      },
      {
        name: "Garden & Outdoor Space",
        icon: feature3,
      },
      {
        name: "Private Parking",
        icon: feature4,
      },
      {
        name: "24/7 Security",
        icon: feature5,
      },
      {
        name: "Nearby Shopping ",
        icon: feature6,
      },
      {
        name: "Close to Schools",
        icon: feature7,
      },
      {
        name: "Nearby Restaurants",
        icon: feature8,
      },
      {
        name: "AC Facilites",
        icon: feature9,
      },
      {
        name: "Pet Allowance",
        icon: feature10,
      },
    ],
    address: "777 Garden Path, Bronx, NY 10451",
    rating: 4.4,
    reviews: 22,
  },
];
export const bioData = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    date: "10 Oct, 2025",
    readTime: "2 min read",
    title: "Understanding Your Rental Agreement",
    description:
      "Before signing, know your rights and responsibilities as a tenant.",
    author: "RenterPay Team",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    date: "12 Oct, 2025",
    readTime: "3 min read",
    title: "5 Things to Check Before Renting an Apartment",
    description:
      "From neighborhood safety to hidden fees — here's what to look for.",
    author: "RenterPay Team",
  },

  {
    id: 3,
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    date: "20 Oct, 2025",
    readTime: "3 min read",
    title: "How Security Deposits Really Work",
    description: "Know when and how you can get your deposit back legally.",
    author: "RenterPay Team",
  },

  {
    id: 4,
    img: "https://images.unsplash.com/photo-1599423300746-b62533397364",
    date: "24 Oct, 2025",
    readTime: "2 min read",
    title: "Understanding Rent Increases",
    description:
      "Learn why your rent might go up and what you can do about it.",
    author: "RenterPay Team",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    date: "25 Oct, 2025",
    readTime: "3 min read",
    title: "The Importance of Reading the Fine Print",
    description:
      "Don’t skip the small text — it could cost you big time later.",
    author: "RenterPay Team",
  },
  {
    id: 6,
    img: "https://images.unsplash.com/photo-1599423300746-b62533397364",
    date: "28 Oct, 2025",
    readTime: "4 min read",
    title: "How to Handle Rental Disputes Peacefully",
    description:
      "Simple steps to resolve issues with your landlord or neighbors.",
    author: "RenterPay Team",
  },

  {
    id: 7,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    date: "02 Nov, 2025",
    readTime: "3 min read",
    title: "How to Move Out Without Losing Your Deposit",
    description: "Follow this checklist before handing over your keys.",
    author: "RenterPay Team",
  },
  {
    id: 8,
    img: "https://images.unsplash.com/photo-1554995207-c18c203602cb",
    date: "05 Nov, 2025",
    readTime: "2 min read",
    title: "What Makes a Lease Agreement Legal?",
    description: "Understand the essential clauses that make your lease valid.",
    author: "RenterPay Team",
  },

  {
    id: 9,
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    date: "09 Nov, 2025",
    readTime: "3 min read",
    title: "How to Break a Lease the Right Way",
    description: "Leaving early? Here’s how to do it without legal trouble.",
    author: "RenterPay Team",
  },
  {
    id: 10,
    img: "https://images.unsplash.com/photo-1599423300746-b62533397364",
    date: "12 Nov, 2025",
    readTime: "2 min read",
    title: "Understanding Utility Bills in Rentals",
    description:
      "Learn which utilities are your responsibility and how to save.",
    author: "RenterPay Team",
  },
];

export const testimonials: TestimonialCard[] = [
  {
    id: 1,
    name: "James Carter",
    location: "Los Angeles, USA",
    content:
      "I love the natural light and spaciousness of this apartment. The 24/7 security gives me peace of mind. The neighborhood is quiet and the neighbors are friendly.",
    rating: 5,
    imageUrl:
      "https://z-cdn-media.chatglm.cn/files/5cc2a707-34ae-4557-aa26-fd1f341fc52c_pasted_image_1760684869084.png?auth_key=1792220877-57137f3c85d54cff8cd2271607e8189e-0-1d4870130c9cd916be8b85da87cac676",
  },
  {
    id: 2,
    name: "Emily Rodriguez",
    location: "New York, USA",
    content:
      "The location is perfect for my daily commute. The amenities are top-notch and the management is responsive. I couldn't ask for a better place to live.",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/testimonial2/200/200.jpg",
  },
  {
    id: 3,
    name: "Michael Chen",
    location: "San Francisco, USA",
    content:
      "Modern design with excellent layout. The neighborhood is quiet yet close to everything I need. The building facilities are exceptional.",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/testimonial3/200/200.jpg",
  },
  {
    id: 4,
    name: "Sarah Johnson",
    location: "Chicago, USA",
    content:
      "Spacious rooms with great views. The building has excellent facilities and the community is friendly. I've been living here for two years and love it.",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/testimonial4/200/200.jpg",
  },
  {
    id: 5,
    name: "David Williams",
    location: "Seattle, USA",
    content:
      "Perfect for my family. The schools nearby are great and the park is just a few blocks away. The apartment is spacious and well-maintained.",
    rating: 5,
    imageUrl: "https://picsum.photos/seed/testimonial5/200/200.jpg",
  },
];



// dashboard
// app/utils/icons.ts
// ... (same imports as before)

export const sIcons = {
  s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11
};

export const aIcons = {
  a1, a2, a3, a4, a5, a6, a7, a8, a9, a10, a11
};

// Create mapping from string names to icons
export const iconMap = {
  'Home': { inactive: sIcons.s1, active: aIcons.a1 },
  'BarChart2': { inactive: sIcons.s2, active: aIcons.a2 },
  'Users': { inactive: sIcons.s3, active: aIcons.a3 },
  'FileText': { inactive: sIcons.s4, active: aIcons.a4 },
  'MessageSquare': { inactive: sIcons.s5, active: aIcons.a5 },
  'CreditCard': { inactive: sIcons.s6, active: aIcons.a6 },
  'PieChart': { inactive: sIcons.s7, active: aIcons.a7 },
  'Settings': { inactive: sIcons.s8, active: aIcons.a8 },
};