# CRUD Backend

Express.js backend API with Task CRUD operations following Controller/Service/Dao/Model architecture.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file based on `.env.example`:
```
MainPort=3000
MongoURI=mongodb://localhost:27017/crud-app
SESSION_tokenSECRET=your-secret-key-here
SESSION_refreshTokenSECRET=your-refresh-secret-key-here
```

3. Make sure MongoDB is running on your system.

4. Start the server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

## API Endpoints

All endpoints require authentication via `x-access-token` header.

- `POST /api/crud/CreateTask` - Create a new task
- `GET /api/crud/GetTask` - Get tasks (supports pagination and search)
- `PUT /api/crud/UpdateTask/:id` - Update a task
- `DELETE /api/crud/DeleteTask/:id` - Delete a task

## Project Structure

- `Controllers/` - Request handlers
- `Services/` - Business logic layer
- `Dao/` - Data access layer
- `model/` - Mongoose models
- `common/` - Common utilities (error handlers)
- `configuration/` - Configuration files (verification, etc.)
- `routes.js` - Route definitions

## Testing

For testing without authentication, you can temporarily remove `verifyToken` middleware from routes in `routes.js`.


