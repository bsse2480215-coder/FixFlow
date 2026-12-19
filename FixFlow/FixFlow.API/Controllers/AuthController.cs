
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using FixFlow.API.Data;
using FixFlow.API.Models;

namespace FixFlow.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly ApplicationDbContext _context;
        private readonly PasswordHasher<User> _passwordHasher;

        public AuthController(ApplicationDbContext context)
        {
            _context = context;
            _passwordHasher = new PasswordHasher<User>();
        }

        // User Registration
        [HttpPost("register")]
        public async Task<IActionResult> Register(User user)
        {
            bool exists = await _context.Users
                .AnyAsync(u => u.Email == user.Email);

            if (exists)
                return BadRequest("Email already registered.");

            string password = user.PasswordHash;

            if (string.IsNullOrWhiteSpace(password))
                return BadRequest("Password is required.");

            user.PasswordHash =
                _passwordHasher.HashPassword(user, password);

            user.UserId = 0;
            user.Role = "User";

            _context.Users.Add(user);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                user.UserId,
                user.FullName,
                user.Email,
                user.Role
            });
        }

        // User and Admin Login
        [HttpPost("login")]
        public async Task<IActionResult> Login(User loginData)
        {
            var user = await _context.Users
                .FirstOrDefaultAsync(u => u.Email == loginData.Email);

            if (user == null)
                return Unauthorized("Invalid email or password.");

            var result = _passwordHasher.VerifyHashedPassword(
                user,
                user.PasswordHash,
                loginData.PasswordHash
            );

            if (result == PasswordVerificationResult.Failed)
                return Unauthorized("Invalid email or password.");

            return Ok(new
            {
                Message = "Login successful",
                user.UserId,
                user.FullName,
                user.Email,
                user.Role
            });
        }

        // Technician Login
        [HttpPost("technician-login")]
        public async Task<IActionResult> TechnicianLogin(User loginData)
        {
            var technician = await _context.Technicians
                .FirstOrDefaultAsync(t => t.Email == loginData.Email);

            if (technician == null)
                return Unauthorized("Invalid email or password.");

            if (string.IsNullOrWhiteSpace(loginData.PasswordHash))
                return BadRequest("Password is required.");

            var technicianPasswordHasher =
                new PasswordHasher<Technician>();

            var result = technicianPasswordHasher.VerifyHashedPassword(
                technician,
                technician.PasswordHash,
                loginData.PasswordHash
            );

            if (result == PasswordVerificationResult.Failed)
                return Unauthorized("Invalid email or password.");

            return Ok(new
            {
                Message = "Technician login successful",
                technician.TechnicianId,
                technician.FullName,
                technician.Email,
                Role = "Technician"
            });
        }
        // Set password for an existing technician
        [HttpPut("technician-set-password/{id}")]
        public async Task<IActionResult> SetTechnicianPassword(
            int id, [FromBody] string password)
        {
            var technician = await _context.Technicians
                .FindAsync(id);

            if (technician == null)
                return NotFound("Technician not found.");

            if (string.IsNullOrWhiteSpace(password))
                return BadRequest("Password is required.");

            var hasher = new PasswordHasher<Technician>();

            technician.PasswordHash =
                hasher.HashPassword(technician, password);

            await _context.SaveChangesAsync();

            return Ok("Technician password set successfully.");
        }
    }

}
