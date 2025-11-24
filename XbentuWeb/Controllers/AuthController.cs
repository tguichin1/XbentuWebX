using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using XbentuWeb.DTO;
using XbentuWeb.Models;
using XbentuWeb.Interfaces;
namespace XbentuWeb.Controllers
{
    [ApiController]
    [Route("api/auth")]
    public class AuthController : ControllerBase
    {
        private readonly UserManager<AppUser> _userManager;
        private readonly SignInManager<AppUser> _signInManager;
        private readonly ITokenService _tokenService;

        [HttpPost("register")]
        public async Task<ActionResult<AuthResponseDto>> Register(RegisterDto dto)
        {
            var user = new AppUser{ UserName = dto.Email, Email = dto.Email, DisplayName = dto.DisplayName};
            var result = await _userManager.CreateAsync(user, dto.Password);

            if(!result.Succeeded) return BadRequest(result.Errors);

            return await GenerateTokens(user);
        } 

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponseDto>> Login(LoginDto dto)
        {
            Console.WriteLine("Login attempt for email: " + dto.Email);
            Console.WriteLine("Login attempt for password: " + dto.Password);
            
            var user = await _userManager.FindByEmailAsync(dto.Email);
            
            if(user == null) return Unauthorized("Invalid credentials");

            var result = await _signInManager.CheckPasswordSignInAsync(user, dto.Password, lockoutOnFailure: true);

            if(!result.Succeeded) return Unauthorized("Invalid credentials");

            return await GenerateTokens(user);
        }

        private async Task<AuthResponseDto> GenerateTokens(AppUser user)
        {
            var token = _tokenService.CreateToken(user);
            var refreshToken = _tokenService.CreateRefreshToken();

            user.RefreshToken = refreshToken;
            user.RefreshTokenExpiry = DateTime.UtcNow.AddMinutes(15);
            await _userManager.UpdateAsync(user);

            return new AuthResponseDto(token, refreshToken, DateTime.UtcNow.AddMinutes(15));
        }

        public AuthController(UserManager<AppUser> userManager, ITokenService tokenService, SignInManager<AppUser> signInManager)
        {
            _userManager = userManager;
            _tokenService = tokenService;
            _signInManager = signInManager;
        }

    }
}