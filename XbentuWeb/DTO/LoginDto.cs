namespace XbnetuWeb.DTO
{
    public record RegisterDto(string Email, string DisplayName, string Password);
    public record LoginDto(string Email, string Password);
}