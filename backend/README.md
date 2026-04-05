# My Backend Project

This project is a backend application that provides user authentication functionalities including registration, login, and password recovery. It is built using TypeScript and Express.

## Features

- User registration
- User login
- Password recovery
- JWT-based authentication
- Input validation
- Error handling

## Project Structure

```
my-backend-project
├── src
│   ├── index.ts               # Entry point of the application
│   ├── server.ts              # Sets up the Express server
│   ├── config
│   │   ├── index.ts           # Configuration settings
│   │   └── database.ts        # Database connection logic
│   ├── controllers
│   │   └── auth.controller.ts  # Authentication controller
│   ├── routes
│   │   └── auth.routes.ts      # Authentication routes
│   ├── services
│   │   └── auth.service.ts      # Authentication business logic
│   ├── models
│   │   └── user.model.ts        # User model
│   ├── middlewares
│   │   ├── auth.middleware.ts    # Authentication middleware
│   │   └── error.middleware.ts   # Error handling middleware
│   ├── utils
│   │   ├── jwt.ts               # JWT utility functions
│   │   └── mailer.ts            # Email utility functions
│   ├── validators
│   │   └── auth.validator.ts     # Input validation functions
│   └── types
│       └── express.d.ts         # Extended Express types
├── tests
│   └── auth.test.ts             # Unit tests for authentication
├── migrations
│   └── README.md                # Database migrations documentation
├── .env.example                  # Example environment variables
├── package.json                  # npm configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd my-backend-project
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Set up environment variables by copying `.env.example` to `.env` and updating the values as needed.

## Usage

To start the application, run:
```
npm start
```

## Testing

To run the tests, use:
```
npm test
```

## License

This project is licensed under the MIT License.