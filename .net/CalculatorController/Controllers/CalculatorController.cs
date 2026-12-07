using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace CalculatorController.Controllers
{
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class CalculatorController : ControllerBase
    {
        [HttpGet]
        public int Add(int a, int b)
        {
            return a + b;
        }
        [HttpGet]
        public int Sub(int a, int b)
        {
            return a - b;
        }
        [HttpGet]
        public int Mul(int a, int b)
        {
            return a * b;
        }
        [HttpGet]
        public int Div(int a, int b)
        {
            return a * b;
        }
    }
}
