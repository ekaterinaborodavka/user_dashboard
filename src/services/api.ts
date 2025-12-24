import axios from 'axios';

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  age?: number;
  gender?: 'male' | 'female';
  image?: string;
  accessToken?: string;
  refreshToken?: string;
}

export const api = axios.create({
  baseURL: 'https://dummyjson.com',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const loginRequest = async (data: { username: string; password: string }): Promise<User> => {
  const res = await api.post<User>('/auth/login', {
    username: data.username,
    password: data.password,
  });
  return res.data;
};

export const fetchUsersRequest = async (): Promise<User[]> => {
  const res = await api.get<{ users: User[] }>('/users');
  return res.data.users;
};
