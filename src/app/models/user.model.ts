export interface User {
  id?: number;
  name: string;
  lastname: string;
  email: string;
  roleName?: string;
}

export interface UserCreate {
  name: string;
  lastname: string;
  email: string;
  password: string;
  roleId: number;
}
