using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using TaskManagement.Api.Services;

namespace TaskManagement.Api.Controllers
{
    public class HomeController : Controller
    {
        private readonly ITaskService _taskService;

        public HomeController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        public async Task<IActionResult> Index()
        {
            var tasks = await _taskService.GetAllTasksAsync();
            return View(tasks);
        }
    }
}
