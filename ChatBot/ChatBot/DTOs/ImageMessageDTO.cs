using System.Text.Json.Serialization;

namespace ChatBot.DTOs
{
    public class ImageMessageDTO
    {
        [JsonPropertyName("model")]
        public string? Model { get; set; }
        [JsonPropertyName("prompt")]
        public string Prompt { get; set; }
    }
}
