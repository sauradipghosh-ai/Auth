import argon2 from 'argon2';
import * as jwt from 'jsonwebtoken';
import { User, UserInput, AuthResponse } from './types';

// In-memory user storage (replace with database in production)
const users: User[] = [];

// Get environment variables with proper fallbacks
function getJWTSecret(): string {
  return process.env.JWT_SECRET ?? "your-secret-key";
}

function getJWTExpiresIn(): string {
  return process.env.JWT_EXPIRES_IN ?? "1h";
}

function getJWTAlgorithm(): string {
  return  process.env.JWT_ALGORITHM ?? 'HS256';
}
/**
 * Register a new user
 */
export async function register(userInput: UserInput): Promise<AuthResponse> {
  try {
    // Check if user already exists
    const existingUser = users.find(u => u.email === userInput.email);
    if (existingUser) {
      return {
        success: false,
        message: 'User already exists'
      };
    }

    // Hash password with argon2 (automatically generates dynamic salt)
    const hashedPassword = await argon2.hash(userInput.password);

    // Create new user
    const newUser: User = {
      id: generateId(),
      email: userInput.email,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(newUser);

    // Generate JWT token
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email },
      getJWTSecret(),
      { 
        expiresIn: getJWTExpiresIn(),
        algorithm: getJWTAlgorithm()
      } as jwt.SignOptions
    );

    return {
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: newUser.id,
        email: newUser.email
      }
    };
  } catch (error) {
    return {
      success: false,
      message: 'Registration failed'
    };
  }
}

/**
 * Login user
 */
export async function login(userInput: UserInput): Promise<AuthResponse> {
  try {
    // Find user
    const user = users.find(u => u.email === userInput.email);
    if (!user) {
      return {
        success: false,
        message: 'Invalid credentials'
      };
    }

    // Verify password using argon2
    const isPasswordValid = await argon2.verify(user.password, userInput.password);
    if (!isPasswordValid) {
      return {
        success: false,
        message: 'Invalid credentials'
      };
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      getJWTSecret(),
      { 
        expiresIn: getJWTExpiresIn(),
        algorithm: getJWTAlgorithm()
      } as jwt.SignOptions
    );

    return {
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email
      }
    };
  } catch (error) {
    return {
      success: false,
      message: 'Login failed'
    };
  }
}

/**
 * Verify JWT token
 */
export function verifyToken(token: string): { valid: boolean; payload?: any } {
  try {
    const payload = jwt.verify(token, getJWTSecret());
    return { valid: true, payload };
  } catch (error) {
    return { valid: false };
  }
}

/**
 * Get user by ID
 */
export function getUserById(id: string): User | undefined {
  return users.find(u => u.id === id);
}

/**
 * Generate unique ID
 */
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}
