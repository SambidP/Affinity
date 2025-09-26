export interface User {
  id: number;
  name: string;
  age: number;
  gender: string;
  preference: string;
  hobbies: string[];
  location: string;
  photos: string[];
  description: string;
  flags?: number;
  role?: string;
}
