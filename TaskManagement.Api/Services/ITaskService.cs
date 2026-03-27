using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using TaskManagement.Api.Models;

namespace TaskManagement.Api.Services
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskItem>> GetAllTasksAsync();
        Task<TaskItem?> GetTaskByIdAsync(Guid id);
        Task<TaskItem> CreateTaskAsync(TaskItem task);
        Task<TaskItem?> UpdateTaskAsync(Guid id, TaskItem task);
        Task<bool> DeleteTaskAsync(Guid id);
    }
}
