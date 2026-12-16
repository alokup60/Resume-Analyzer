export type AuthProvider = "email" | "google";

export interface AuthUserDTO {
  id: string;
  name: string;
  email: string;
  providers: AuthProvider[];
}

export interface JwtPayload {
  sub: string;
  email: string;
}
