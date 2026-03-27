using Microsoft.EntityFrameworkCore;
using TaskManagement.Api.Models;

namespace TaskManagement.Api.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<TaskItem> Tasks { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            // Seed initial data if needed
            modelBuilder.Entity<TaskItem>().HasData(
                new TaskItem { Id = Guid.NewGuid(), Title = "First Task", Description = "Learn .NET Core API", IsCompleted = false, CreatedAt = DateTime.UtcNow },
                new TaskItem { Id = Guid.NewGuid(), Title = "Second Task", Description = "Learn Angular", IsCompleted = false, CreatedAt = DateTime.UtcNow }
            );
        }
    }
}
