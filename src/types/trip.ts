export type Coordinates = {
  latitude: number;
  longitude: number;
};

export type Trip = {
  id: string;
  userId: string;
  title: string;
  location: string;
  description: string;
  date: Date;
  rating: number; // 1 to 5
  favourite: boolean;
  photo: string | null; // compressed image stored as a data URI
  coords: Coordinates | null;
  createdAt: Date;
};

// The values the user fills in on the add/edit form.
export type TripInput = Pick<
  Trip,
  'title' | 'location' | 'description' | 'date' | 'rating' | 'favourite' | 'photo' | 'coords'
>;
