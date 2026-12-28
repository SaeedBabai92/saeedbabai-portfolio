# Saeed Babai · Software development and testing

I build web applications with C#, ASP.NET and SQL. I also have experience supporting live applications and automating Android tests.

[Live portfolio](https://saeedbabai92.github.io/saeedbabai-portfolio/) · [English version](https://saeedbabai92.github.io/saeedbabai-portfolio/?lang=en) · [LinkedIn](https://www.linkedin.com/in/saeed-babai/) · [GitHub](https://github.com/SaeedBabai92)

## Selected projects

### [KuittiFlow](https://github.com/SaeedBabai92/kuittiflow)

Compare spending by week or month. The [browser demo](https://saeedbabai92.github.io/kuittiflow/) lets you enter purchases by hand or try sample receipts. It keeps the data in your browser. The local version uses an ASP.NET Core API written in C# to read receipt images with Tesseract OCR.

### [Virta](https://github.com/SaeedBabai92/virta-android)

An Android app for tracking travel expenses offline. Enter an expense in Vietnamese dong and see its value in euros. Virta saves the exchange rate with each entry, so rate changes don’t affect past expenses. The project includes automated tests.

### [PlateStack](https://github.com/SaeedBabai92/PlateStack)

Two apps built with React Native, Expo and SQLite. The food diary tracks portions and nutrients. The workout log records sets, reps, weights and supersets. Both support Finnish and English. [Try both apps in the demo](https://platestack-demo.featherychina7.chatgpt.site/).

## Run the portfolio locally

GitHub Pages serves the [static site](docs/) from the main branch. Open `docs/index.html` in a browser to try the examples. They use fixed values and run entirely on the page.

### Blazor Server

The Finnish site uses Blazor Server and needs the .NET 8 SDK. It runs without a database. Run these commands from the repository root.

```sh
dotnet build Portfolio.sln -c Release
dotnet run --project src/Portfolio.Web --launch-profile https
```

Open [the local portfolio](https://localhost:7267). You may need to trust the ASP.NET Core development certificate.

[Pages](src/Portfolio.Web/Features) · [Layout](src/Portfolio.Web/Layout/MainLayout.razor) · [Styles](src/Portfolio.Web/wwwroot/css/global.css) · [MIT license](LICENSE)
