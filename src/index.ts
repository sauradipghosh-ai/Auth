import express, { Request, Response } from 'express';
import { register, login, getUserById } from './auth';
import { authenticateToken } from './middleware';
import { UserInput } from './types';
import dotenv from 'dotenv';


// Load environment variables
dotenv.config();

const app = express();

// console.log("Environment Values : ",process.env.PORT,process.env.JWT_SECRET,process.env.JWT_EXPIRES_IN);

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Simple Authentication API',
    endpoints: {
      register: 'POST /api/register',
      login: 'POST /api/login',
      profile: 'GET /api/profile (protected)'
    }
  });
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date() });
});


// Register endpoint
app.post('/api/register', async (req: Request, res: Response) => {
  const { email, password }: UserInput = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required'
    });
  }

  const result = await register({ email, password });
  const statusCode = result.success ? 201 : 400;
  res.status(statusCode).json(result);
});

// Login endpoint
app.post('/api/login', async (req: Request, res: Response) => {
  const { email, password }: UserInput = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required'
    });
  }

  const result = await login({ email, password });
  const statusCode = result.success ? 200 : 401;
  res.status(statusCode).json(result);
});

// Protected route - Get user profile
app.get('/api/profile', authenticateToken, (req: Request, res: Response) => {
  const user = getUserById(req.user!.id);
  
  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found'
    });
  }

  res.json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      createdAt: user.createdAt
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  //console.log("Environment Values : ",process.env);
});
