# Finance Backend

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
SECRET_KEY=your_super_secret_jwt_key_here_change_this_in_production
PORT=9097
MONGODB_URI=mongodb://localhost:27017/finance_app
```

**Important:** Replace `your_super_secret_jwt_key_here_change_this_in_production` with a strong, unique secret key for JWT token signing.

### 3. Start the Server

```bash
npm start
```

## JWT Authentication

The backend uses JWT tokens for authentication. Make sure your frontend is sending the token correctly in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## API Endpoints

- `/api/v1/user/register` - User registration
- `/api/v1/user/login` - User login
- `/api/v1/message/*` - Message operations (requires auth)
- `/api/v1/query/*` - Query operations (requires auth)
- `/api/v1/file/*` - File operations
- `/api/v1/gemini/*` - Gemini AI integration (requires auth)
