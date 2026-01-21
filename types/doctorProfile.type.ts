interface Geolocation {
  lat: number;
  long: number;
}

interface LocationInfo {
  title: string;
  detail: string;
  email: string;
  phone: string;
}

export interface IDoctorLocation {
  geolocation: Geolocation;
  locationInfo: LocationInfo;
  isPrimary: boolean;
}

interface SocialProfiles {
  facebook: string;
  linkedin: string;
  instagram: string;
  twitter: string;
}

export interface IDoctorProfile {
  _id?: string;
  id?: string;
  name: string;
  fullName?: string;
  specialization: string;
  qualifications: string[];
  designation: string;
  startTime: string;
  endTime: string;
  consultationFee: number;
  sessionDuration: number;
  locations: IDoctorLocation[];
  socialProfiles: SocialProfiles;
  bio: string;
  experience: number;
  department: string;
  hospital: string;
  contactNumber: string;
  email: string;
  photoUrl?: string | undefined;
  createdAt?: string;
  updatedAt?: string;
}
