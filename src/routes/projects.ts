import { Router } from 'express';
import { projectsController } from '../controllers/projects.controller';
const router = Router();

router.get('/', projectsController.getAll);
router.get('/:id', projectsController.getById); //id
router.post('/', projectsController.create); //add
router.put('/:id', projectsController.update); //del
router.delete('/:id', projectsController.remove);
export default router;