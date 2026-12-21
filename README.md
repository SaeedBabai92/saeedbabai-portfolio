# Saeed Babai · Software development and testing

I work with C#, ASP.NET and SQL. My background also includes production support and test automation for Android applications. This repository contains my personal portfolio, built with Blazor Server. The pages are in Finnish.

## Selected projects

### [KuittiFlow](https://github.com/SaeedBabai92/kuittiflow)

A browser-based receipt tracker for comparing weekly and monthly spending. The public demo stores purchases in the browser. The local version includes an ASP.NET Core API that reads receipt images with Tesseract.

**[Open the KuittiFlow demo](https://saeedbabai92.github.io/kuittiflow/)**

### [Task list](https://github.com/SaeedBabai92/todolist)

A React exercise in managing state and persisting it in the browser. Add tasks, set deadlines and mark tasks as complete.

## Run the portfolio

Install the .NET 8 SDK. From the repository root, run the following commands.

```sh
dotnet build Portfolio.sln -c Release
dotnet run --project src/Portfolio.Web --launch-profile https
```

Open [the local portfolio](https://localhost:7267). On a new development machine you may need to trust the ASP.NET Core development certificate.

## Structure

- [Pages](src/Portfolio.Web/Features) cover home, projects, background and contact details.
- [MainLayout](src/Portfolio.Web/Layout/MainLayout.razor) and [NavMenu](src/Portfolio.Web/Components/Navigation/NavMenu.razor) provide shared navigation and layout.
- [Global styles](src/Portfolio.Web/wwwroot/css/global.css) set the palette and type. Component-specific styles live next to their Razor files.

The site renders content from Razor components. The solution also contains application, contracts and data-access projects for future extensions. Running the portfolio requires no database.

[GitHub profile](https://github.com/SaeedBabai92) · [MIT license](LICENSE)
