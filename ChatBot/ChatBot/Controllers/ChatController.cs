using ChatBot.DTOs;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ChatBot.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ChatController : ControllerBase
    {
        IHttpClientFactory clientFactory;
        public ChatController(IHttpClientFactory _clientFactory)
        {
            clientFactory = _clientFactory;
        }
        [HttpPost]
        public async Task<ActionResult> postMessage([FromBody]ChatCompletionRequest message)
        {
            message.Model = "gpt-4.1-nano";
            var client = clientFactory.CreateClient("OpenAIClient");
            // 1. Safely check if the incoming request actually has an Authorization header
            if (Request.Headers.TryGetValue("Authorization", out var incomingAuth) && !string.IsNullOrEmpty(incomingAuth))
            {
                // 2. Parse the string cleanly into Scheme (Bearer) and Parameter (Token)
                if (System.Net.Http.Headers.AuthenticationHeaderValue.TryParse(incomingAuth, out var authHeader))
                {
                    // 3. Assign it safely to your outgoing HttpClient
                    client.DefaultRequestHeaders.Authorization = authHeader;
                }
            }
            var response = await client.PostAsJsonAsync("https://api.openai.com/v1/chat/completions", message);
            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ChatCompletionResponse>();
                return Ok(result.Choices[0].Message);
            }
            return StatusCode((int)response.StatusCode, "Failed to retrieve response");
        }

        [HttpPost("generate/image")]
        public async Task<ActionResult> generateImage(ImageMessageDTO imageMessage)
        {
            imageMessage.Model = "gpt-image-1-mini";
            var client = clientFactory.CreateClient("OpenAIClient");
            if (Request.Headers.TryGetValue("Authorization", out var authHeader))
            {
                // Removes any existing auth header on the client to avoid duplicates
                client.DefaultRequestHeaders.Remove("Authorization");

                // Forwards the exact header string safely
                client.DefaultRequestHeaders.TryAddWithoutValidation("Authorization", authHeader.ToString());
            }
            var response = await client.PostAsJsonAsync("https://api.openai.com/v1/images/generations", imageMessage);
            if (response.IsSuccessStatusCode)
            {
                var result = await response.Content.ReadFromJsonAsync<ImageGenerationResponse>();
                return Ok(result.Data[0]);
            }
            return StatusCode((int)response.StatusCode, "Failed to generate image");
        }
    }
}
