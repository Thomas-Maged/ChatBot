var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddSwaggerGen();
builder.Services.AddHttpClient();
var myAllowAllOriginsPolicy = "_myAllowAllOriginsPolicy";

builder.Services.AddCors(options =>
{
    options.AddPolicy(name: myAllowAllOriginsPolicy,
                      policy =>
                      {
                          policy.AllowAnyOrigin()   // Allows any domain
                                .AllowAnyHeader()   // Allows any HTTP header
                                .AllowAnyMethod();  // Allows GET, POST, PUT, etc.
                      });
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapSwagger();
    app.MapSwaggerUI();
    app.UseCors(myAllowAllOriginsPolicy);

}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
