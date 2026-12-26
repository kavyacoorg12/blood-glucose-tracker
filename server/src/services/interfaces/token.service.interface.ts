export interface ITokenService {
  generateAccessToken(userId: string, email: string): string;
  validateAccessToken(
    token: string,
  ): { userId: string; email: string; exp: number } | null;
}
