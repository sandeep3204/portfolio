# Jillepalli Sandeep Portfolio

Premium single-page portfolio built with .NET 10 Blazor Web App and Interactive Server rendering.

## Prerequisites

- .NET SDK 10.0+
- VS Code with C# Dev Kit and .NET Install Tool extensions (optional)

## Run locally

```powershell
dotnet restore
dotnet run
```

Open the URL printed by ASP.NET Core. The app uses the information in `Components/Pages/Home.razor`; the supplied portrait is `wwwroot/images/profile.png`. Replace it with another image at the same path to change the profile photo.

## Resume

`wwwroot/documents/Jillepalli_Sandeep_Resume.html` is an ATS-friendly printable resume. The Download resume button downloads it; open it in a browser and choose Print → Save as PDF. A PDF binary is not generated in this lightweight build.

## Contact email

The contact form validates with Blazor DataAnnotations and opens a pre-filled `mailto:` message. No SMTP credentials are stored. To add server-side delivery, introduce an email service and configure credentials through environment variables or .NET User Secrets.

## Customize

Update the strongly typed arrays in `Home.razor` for personal details, skills, experience, education and projects. Adjust the visual system in `wwwroot/app.css` and lightweight interaction helpers in `wwwroot/js/portfolio.js`.

## Publish

```powershell
dotnet publish -c Release -o ./publish
```

Deploy the publish folder to Azure App Service or IIS with the ASP.NET Core Hosting Bundle installed. Configure HTTPS at the hosting layer and set `ASPNETCORE_ENVIRONMENT=Production`.

## Troubleshooting

If default `bin`/`obj` directories are not writable in a managed environment, use `-p:BaseOutputPath=<writable path> -p:BaseIntermediateOutputPath=<writable path>`. The page remains usable with animations disabled and respects `prefers-reduced-motion`.
