import express from 'express';
import { createProject, getProjects, getProjectById, addMemberToProject } from '../controllers/projectController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getProjects)
  .post(protect, admin, createProject);

router.route('/:id')
  .get(protect, getProjectById);

router.route('/:id/members')
  .post(protect, admin, addMemberToProject);

export default router;
