using XbentuWeb.Models;

namespace XbentuWeb.Interfaces
{
    public interface ITokenService
    {
        string CreateToken(AppUser user);
        string CreateRefreshToken();
    }
}