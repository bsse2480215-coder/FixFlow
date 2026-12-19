
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using FixFlow.API.Data;
using FixFlow.API.Models;

namespace FixFlow.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ComplaintsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ComplaintsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get all complaints
        [HttpGet]
        public async Task<IActionResult> GetComplaints()
        {
            var complaints = await _context.Complaints.ToListAsync();
            return Ok(complaints);
        }

        // Get complaints by user ID with technician name
        [HttpGet("user/{userId}")]
        public async Task<IActionResult> GetUserComplaints(int userId)
        {
            var complaints = await _context.Complaints
                .Where(c => c.UserId == userId)
                .Select(c => new
                {
                    c.ComplaintId,
                    c.Title,
                    c.Description,
                    c.Category,
                    c.Priority,
                    c.Status,
                    c.UserId,
                    c.TechnicianId,
                    c.CreatedAt,

                    TechnicianName = _context.Technicians
                        .Where(t => t.TechnicianId == c.TechnicianId)
                        .Select(t => t.FullName)
                        .FirstOrDefault()
                })
                .ToListAsync();

            return Ok(complaints);
        }

        // Get complaints assigned to a technician
        [HttpGet("technician/{technicianId}")]
        public async Task<IActionResult> GetTechnicianComplaints(int technicianId)
        {
            var complaints = await _context.Complaints
                .Where(c => c.TechnicianId == technicianId)
                .Select(c => new
                {
                    c.ComplaintId,
                    c.Title,
                    c.Description,
                    c.Category,
                    c.Priority,
                    c.Status,
                    c.UserId,
                    c.TechnicianId,
                    c.CreatedAt
                })
                .ToListAsync();

            return Ok(complaints);
        }

        // Get complaint by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetComplaint(int id)
        {
            var complaint = await _context.Complaints.FindAsync(id);

            if (complaint == null)
                return NotFound();

            return Ok(complaint);
        }

        // Add new complaint
        [HttpPost]
        public async Task<IActionResult> AddComplaint(Complaint complaint)
        {
            _context.Complaints.Add(complaint);
            await _context.SaveChangesAsync();

            return Ok(complaint);
        }

        // Update complaint
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateComplaint(
            int id, Complaint complaint)
        {
            if (id != complaint.ComplaintId)
                return BadRequest();

            _context.Entry(complaint).State = EntityState.Modified;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // Delete complaint
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteComplaint(int id)
        {
            var complaint = await _context.Complaints.FindAsync(id);

            if (complaint == null)
                return NotFound();

            _context.Complaints.Remove(complaint);
            await _context.SaveChangesAsync();

            return Ok();
        }

        // Assign technician to complaint
        [HttpPut("assign/{complaintId}")]
        public async Task<IActionResult> AssignTechnician(
            int complaintId, [FromBody] int technicianId)
        {
            var complaint = await _context.Complaints
                .FindAsync(complaintId);

            if (complaint == null)
                return NotFound("Complaint not found.");

            var technician = await _context.Technicians
                .FindAsync(technicianId);

            if (technician == null)
                return NotFound("Technician not found.");

            complaint.TechnicianId = technicianId;

            await _context.SaveChangesAsync();

            return Ok("Technician assigned successfully.");
        }
    }
}
