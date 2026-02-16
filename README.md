# Food App Backend

A Node.js/Express backend server for a food delivery application, built with **TypeScript** and integrated with Appwrite as the backend-as-a-service platform.

## Features

- ✨ TypeScript for type-safe development
- 🚀 Express.js REST API
- 📦 Appwrite integration for database, authentication, and file storage
- 🔄 CORS support with configurable origins
- 🛡️ Error handling middleware
- 📝 Request logging middleware
- 🔐 Authentication middleware (template)
- ⚙️ Environment configuration via `.env`
- 🏗️ Clean project structure with separation of concerns

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: Appwrite
- **Dev Tools**: tsx, TypeScript, Nodemon

## Project Structure

```
food-app-backend/
├── src/
│   ├── config/
│   │   └── appwrite.ts          # Appwrite SDK configuration
│   ├── routes/
│   │   ├── users.ts             # User endpoints
│   │   ├── foods.ts             # Food endpoints
│   │   └── orders.ts            # Order endpoints
│   ├── middleware/
│   │   ├── auth.ts              # Authentication middleware
│   │   ├── errorHandler.ts      # Global error handling
│   │   └── logger.ts            # Request logging
│   ├── controllers/             # Business logic (ready for implementation)
│   ├── utils/
│   │   └── responseHandler.ts   # API response helpers
│   └── server.ts                # Application entry point
├── dist/                        # Compiled JavaScript (generated)
├── .env                        # Environment variables
├── .env.example                # Example environment template
├── .gitignore
├── tsconfig.json               # TypeScript configuration
├── package.json
└── README.md
```

## Installation

1. **Install dependencies**:

```bash
npm install
```

2. **Create a `.env` file** from the template:

```bash
cp .env.example .env
```

3. **Configure Appwrite**:
   - Get credentials from [Appwrite Cloud Dashboard](https://cloud.appwrite.io)
   - Update `.env` with:
     - `APPWRITE_API_KEY`
     - `APPWRITE_PROJECT_ID`
     - `APPWRITE_DATABASE_ID`

## Running the Server

### Development (with hot reload)

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Run production build

```bash
npm start
```

The server will run on `http://localhost:5000` (configurable via PORT env variable).

## API Endpoints

| Method | Endpoint              | Description         |
| ------ | --------------------- | ------------------- |
| GET    | `/api/health`         | Server health check |
| GET    | `/api`                | API information     |
| GET    | `/api/users`          | User routes         |
| POST   | `/api/users/register` | User registration   |
| POST   | `/api/users/login`    | User login          |
| GET    | `/api/foods`          | Food list           |
| GET    | `/api/foods/:id`      | Get food by ID      |
| POST   | `/api/foods`          | Create food item    |
| GET    | `/api/orders`         | Orders list         |
| POST   | `/api/orders`         | Create order        |

## Environment Variables

### Required

- `APPWRITE_API_KEY` - Your Appwrite API key
- `APPWRITE_PROJECT_ID` - Your Appwrite project ID
- `APPWRITE_DATABASE_ID` - Your Appwrite database ID

### Optional

- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (default: development)
- `APPWRITE_ENDPOINT` - Appwrite API endpoint (default: https://cloud.appwrite.io/v1)
- `CORS_ORIGIN` - CORS allowed origin (default: http://localhost:3000)
- `APPWRITE_COLLECTION_USERS` - Users collection ID (default: users)
- `APPWRITE_COLLECTION_FOODS` - Foods collection ID (default: foods)
- `APPWRITE_COLLECTION_ORDERS` - Orders collection ID (default: orders)

See `.env.example` for all available options.

## TypeScript Configuration

The project uses strict TypeScript settings (`strict: true`) for maximum type safety and development experience.

### Key TypeScript Settings:

- **Target**: ES2020
- **Module**: CommonJS
- **Strict Mode**: Enabled
- **ESModuleInterop**: Enabled
- **Source Maps**: Enabled for debugging

## Next Steps

1. **Create Controllers**: Add business logic in `src/controllers/` directory
2. **Implement Database Operations**: Use Appwrite SDK in your routes/controllers
3. **Add Authentication**: Implement Appwrite Sessions or JWT
4. **Create Database Schema**: Set up collections in Appwrite dashboard
5. **Add Validation**: Implement request validation for API inputs
6. **Write Tests**: Create test suite for your endpoints
7. **Deploy**: Deploy to a hosting platform (Heroku, Railway, Vercel, etc.)

## Useful Commands

```bash
# Install dependencies
npm install

# TypeScript type checking
npx tsc --noEmit

# Build for production
npm run build

# Development with hot reload
npm run dev

# Production server
npm start
```

## Resources

- [Express Documentation](https://expressjs.com/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Appwrite Documentation](https://appwrite.io/docs)
- [Appwrite Node.js SDK](https://github.com/appwrite/sdk-for-node)
- [Appwrite Recipes](https://appwrite.io/recipes)

## License

ISC
