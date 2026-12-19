
using Microsoft.EntityFrameworkCore;
using FixFlow.API.Models;

namespace FixFlow.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        public DbSet<Complaint> Complaints { get; set; }

        public DbSet<Technician> Technicians { get; set; }
    }
}
