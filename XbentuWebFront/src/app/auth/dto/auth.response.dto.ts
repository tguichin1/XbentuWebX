export interface AuthResponseDto{
    token: string;
    refreshToken: string;    
    expires: Date;
}