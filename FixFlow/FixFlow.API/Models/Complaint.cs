
namespace FixFlow.API.Models
{
    public class Complaint
    {
        public int ComplaintId { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public string Priority { get; set; } = "Medium";

        public string Status { get; set; } = "Submitted";

        public int UserId { get; set; }

        public int? TechnicianId { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
