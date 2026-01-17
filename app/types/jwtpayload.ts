interface JWTPayload {
    sub: string;
    userId: number;
    iat: number;
    exp: number;
    type: string;
}