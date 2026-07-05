import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { registerSchema, loginSchema } from '../schema/auth.schemas';
const router = Router();
// Rutas públicas con validación Zod
router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
// Ruta protegida: necesita token válido
router.get('/me', authMiddleware, authController.me);
export default router;