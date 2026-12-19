
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FixFlow.API.Data;
using FixFlow.API.Models;

namespace FixFlow.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TechniciansController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public TechniciansController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get all technicians
        [HttpGet]
        public async Task<IActionResult> GetTechnicians()
        {
            var technicians = await _context.Technicians.ToListAsync();
            return Ok(technicians);
        }

        // Get technician by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetTechnician(int id)
        {
            var technician = await _context.Technicians.FindAsync(id);

            if (technician == null)
                return NotFound();

            return Ok(technician);
        }

        // Add new technician
        [HttpPost]
        public async Task<IActionResult> AddTechnician(Technician technician)
        {
            _context.Technicians.Add(technician);
            await _context.SaveChangesAsync();

            return Ok(technician);
        }

        // Update technician
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateTechnician(
            int id, Technician technician)
        {
            if (id != technician.TechnicianId)
                return BadRequest();

            _context.Entry(technician).State = EntityState.Modified;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // Delete technician
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTechnician(int id)
        {
            var technician = await _context.Technicians.FindAsync(id);

            if (technician == null)
                return NotFound();

            _context.Technicians.Remove(technician);
            await _context.SaveChangesAsync();

            return Ok();
        }
    }
}
