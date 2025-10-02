import { Router, Request, Response } from 'express';
import { User, AuthRequest, RegisterRequest, AuthResponse } from '../types';
import { authLimiter } from '../middleware/rateLimit';

const router = Router();

// In-memory storage (simulando base de datos)
let users: User[] = [];
let nextUserId = 1;

// Apply rate limiting to auth routes
router.use(authLimiter);

// Helper function to generate dummy token
const generateToken = (userId: number): string => {
  return `dummy_token_${userId}_${Date.now()}`;
};

// Helper function to validate email
const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// POST /auth/register
router.post('/register', (req: Request, res: Response) => {
  try {
    const { name, email, password }: RegisterRequest = req.body;

    // Validaciones básicas
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Todos los campos son obligatorios'
      } as AuthResponse);
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        error: 'Email inválido'
      } as AuthResponse);
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'La contraseña debe tener al menos 6 caracteres'
      } as AuthResponse);
    }

    // Verificar si el usuario ya existe
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'El usuario ya existe'
      } as AuthResponse);
    }

    // Crear nuevo usuario
    const newUser: User = {
      id: nextUserId++,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password, // En producción, esto debería estar hasheado
      createdAt: new Date().toISOString()
    };

    users.push(newUser);

    // Generar token
    const token = generateToken(newUser.id);

    // Respuesta exitosa
    res.status(201).json({
      success: true,
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        createdAt: newUser.createdAt
      }
    } as AuthResponse);

  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as AuthResponse);
  }
});

// POST /auth/login
router.post('/login', (req: Request, res: Response) => {
  try {
    const { email, password }: AuthRequest = req.body;

    // Validaciones básicas
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: 'Email y contraseña son obligatorios'
      } as AuthResponse);
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        error: 'Email inválido'
      } as AuthResponse);
    }

    // Buscar usuario
    const user = users.find(u => u.email === email.toLowerCase().trim());
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      } as AuthResponse);
    }

    // Verificar contraseña (en producción, comparar hash)
    if (user.password !== password) {
      return res.status(401).json({
        success: false,
        error: 'Credenciales inválidas'
      } as AuthResponse);
    }

    // Generar token
    const token = generateToken(user.id);

    // Respuesta exitosa
    res.json({
      success: true,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt
      }
    } as AuthResponse);

  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as AuthResponse);
  }
});

export default router;
