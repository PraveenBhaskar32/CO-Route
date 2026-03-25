export interface User {
  id: string;
  email: string;
  name: string;
  token: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export interface ParkingSpot {
  id: string;
  location: string;
  address: string;
  latitude: number;
  longitude: number;
  price: number;
  availability: boolean;
  totalSpots: number;
  availableSpots: number;
  amenities: string[];
  rating: number;
}

export interface Booking {
  id: string;
  userId: string;
  parkingSpotId: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface SearchFilters {
  location: string;
  availability: boolean;
  priceRange: {
    min: number;
    max: number;
  };
}
