# Vite React Login Project

This project is a simple React application created using Vite that includes a login page with routing. It demonstrates how to set up a basic authentication flow using React Router.

## Project Structure

```
vite-react-login
├── index.html          # Main HTML file
├── package.json        # NPM configuration file
├── tsconfig.json       # TypeScript configuration file
├── vite.config.ts      # Vite configuration file
├── .gitignore          # Git ignore file
├── README.md           # Project documentation
└── src
    ├── main.tsx       # Entry point for the React application
    ├── App.tsx        # Main App component with routing
    ├── routes
    │   └── AppRoutes.tsx # Application routes
    ├── pages
    │   ├── Login.tsx   # Login page component
    │   └── Home.tsx    # Home page component
    ├── components
    │   ├── LoginForm.tsx # Login form component
    │   └── PrivateRoute.tsx # Protected route component
    ├── hooks
    │   └── useAuth.ts   # Custom hook for authentication
    ├── styles
    │   └── globals.css   # Global CSS styles
    └── types
        └── index.ts      # TypeScript types and interfaces
```

## Getting Started

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd vite-react-login
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the development server:**
   ```
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000` to view the application.

## Features

- User authentication with a login form.
- Protected routes that require authentication to access.
- Simple and clean UI using React and Vite.

## License

This project is licensed under the MIT License.