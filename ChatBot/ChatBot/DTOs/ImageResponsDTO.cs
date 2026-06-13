namespace ChatBot.DTOs
{
    using System.Text.Json.Serialization;

    public class ImageGenerationResponse
    {
        [JsonPropertyName("created")]
        public long Created { get; set; }

        [JsonPropertyName("background")]
        public string Background { get; set; } = string.Empty;

        [JsonPropertyName("data")]
        public List<ImageData> Data { get; set; } = new();

        [JsonPropertyName("output_format")]
        public string OutputFormat { get; set; } = string.Empty;

        [JsonPropertyName("quality")]
        public string Quality { get; set; } = string.Empty;

        [JsonPropertyName("size")]
        public string Size { get; set; } = string.Empty;

        [JsonPropertyName("usage")]
        public ImageUsage Usage { get; set; } = new();
    }

    public class ImageData
    {
        [JsonPropertyName("b64_json")]
        public string B64Json { get; set; } = string.Empty;
    }

    public class ImageUsage
    {
        [JsonPropertyName("input_tokens")]
        public int InputTokens { get; set; }

        [JsonPropertyName("input_tokens_details")]
        public ImageTokenDetails InputTokensDetails { get; set; } = new();

        [JsonPropertyName("output_tokens")]
        public int OutputTokens { get; set; }

        [JsonPropertyName("output_tokens_details")]
        public ImageTokenDetails OutputTokensDetails { get; set; } = new();

        [JsonPropertyName("total_tokens")]
        public int TotalTokens { get; set; }
    }

    public class ImageTokenDetails
    {
        [JsonPropertyName("image_tokens")]
        public int ImageTokens { get; set; }

        [JsonPropertyName("text_tokens")]
        public int TextTokens { get; set; }
    }
}
