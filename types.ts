
export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Make password optional so we don't pass it around in the state
}
