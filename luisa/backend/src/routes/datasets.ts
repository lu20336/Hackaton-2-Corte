import { Router, Request, Response } from 'express';
import multer from 'multer';
import { Dataset, ApiResponse } from '../types';
import { apiLimiter, uploadLimiter } from '../middleware/rateLimit';

const router = Router();

// In-memory storage (simulando base de datos)
let datasets: Dataset[] = [];
let nextDatasetId = 1;

// Configure multer for file uploads
const upload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.toLowerCase().endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos CSV'));
    }
  }
});

// Apply rate limiting
router.use(apiLimiter);

// Helper function to extract user ID from token (simplified)
const getUserIdFromToken = (req: Request): number => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return 0;
  }
  
  const token = authHeader.substring(7);
  // En un caso real, verificarías el token JWT
  // Por simplicidad, extraemos el ID del token dummy
  const match = token.match(/dummy_token_(\d+)_/);
  return match ? parseInt(match[1]) : 0;
};

// GET /datasets
router.get('/', (req: Request, res: Response) => {
  try {
    const userId = getUserIdFromToken(req);
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Token de autenticación requerido'
      } as ApiResponse);
    }

    // Filtrar datasets del usuario (en este caso, mostramos todos)
    const userDatasets = datasets.filter(dataset => dataset.userId === userId);

    res.json({
      success: true,
      data: userDatasets
    } as ApiResponse<Dataset[]>);

  } catch (error) {
    console.error('Error al obtener datasets:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as ApiResponse);
  }
});

// POST /datasets (con archivo)
router.post('/', uploadLimiter, upload.single('file'), (req: Request, res: Response) => {
  try {
    const userId = getUserIdFromToken(req);
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Token de autenticación requerido'
      } as ApiResponse);
    }

    const { name, description, tags } = req.body;
    const file = req.file;

    // Validaciones
    if (!name || !description) {
      return res.status(400).json({
        success: false,
        error: 'Nombre y descripción son obligatorios'
      } as ApiResponse);
    }

    if (!file) {
      return res.status(400).json({
        success: false,
        error: 'Archivo CSV es obligatorio'
      } as ApiResponse);
    }

    // Parsear etiquetas
    let parsedTags: string[] = [];
    try {
      parsedTags = JSON.parse(tags || '[]');
    } catch {
      parsedTags = [];
    }

    // Crear nuevo dataset
    const newDataset: Dataset = {
      id: nextDatasetId++,
      name: name.trim(),
      description: description.trim(),
      tags: parsedTags,
      size: file.size,
      createdAt: new Date().toISOString(),
      userId
    };

    datasets.push(newDataset);

    res.status(201).json({
      success: true,
      data: newDataset
    } as ApiResponse<Dataset>);

  } catch (error) {
    console.error('Error al crear dataset:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as ApiResponse);
  }
});

// POST /datasets (solo metadata, sin archivo)
router.post('/metadata', (req: Request, res: Response) => {
  try {
    const userId = getUserIdFromToken(req);
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'Token de autenticación requerido'
      } as ApiResponse);
    }

    const { name, description, tags } = req.body;

    // Validaciones
    if (!name || !description) {
      return res.status(400).json({
        success: false,
        error: 'Nombre y descripción son obligatorios'
      } as ApiResponse);
    }

    // Parsear etiquetas
    let parsedTags: string[] = [];
    try {
      parsedTags = JSON.parse(tags || '[]');
    } catch {
      parsedTags = [];
    }

    // Crear nuevo dataset
    const newDataset: Dataset = {
      id: nextDatasetId++,
      name: name.trim(),
      description: description.trim(),
      tags: parsedTags,
      size: 0,
      createdAt: new Date().toISOString(),
      userId
    };

    datasets.push(newDataset);

    res.status(201).json({
      success: true,
      data: newDataset
    } as ApiResponse<Dataset>);

  } catch (error) {
    console.error('Error al crear dataset:', error);
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    } as ApiResponse);
  }
});

export default router;
