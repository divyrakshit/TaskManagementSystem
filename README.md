# Task Management System

A polished, full-stack Task Management Web Application built with **.NET Core (Web API & MVC)** and **Angular 15**. It includes a beautiful, responsive user interface with modern styling, gradients, and micro-animations.

## 🚀 Features
- **Frontend**: Angular 15, Bootstrap 5, Modern CSS styling (hover effects, animations).
- **Backend API**: .NET Core RESTful API implementing a layered architecture (Controllers -> Services -> Repositories).
- **Backend MVC**: A server-side rendered (SSR) Razor View configured at `/Home` for an alternative way to view tasks.
- **Database**: Entity Framework Core `InMemory` database for seamless demonstration without setup.
- **Full CRUD functionality**: Create, Read, Update, and Delete tasks.

## 🛠️ Tech Stack
- **Frontend**: Angular 15, TypeScript, Bootstrap 5 CSS, HTML5
- **Backend**: C#, .NET 10.0 (utilizing the .NET 6 Web API architecture pattern requested), EF Core InMemory
- **Architecture**: Clean Layered Architecture, REST API + MVC server-side rendering.

## 📦 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/en/download/)
- [.NET SDK](https://dotnet.microsoft.com/download)

### Running the Backend
1. Navigate to the `TaskManagement.Api` directory.
2. Run the application using the HTTP profile:
   ```bash
   cd TaskManagement.Api
   dotnet run --launch-profile "http"
   ```
3. The API will start on `http://localhost:5239`. You can test endpoints via the Swagger UI at `http://localhost:5239/swagger` and view the backend MVC page at `http://localhost:5239/Home`.

### Running the Frontend
1. Navigate to the `task-management-frontend` directory.
2. Install dependencies (if not already installed) and start the Angular CLI server:
   ```bash
   cd task-management-frontend
   npm install
   npm start
   ```
3. Open your browser and navigate to `http://localhost:4200` to interact with the Angular UI!
