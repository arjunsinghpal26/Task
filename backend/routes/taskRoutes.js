import express from 'express';
import { createTask, getTasksByProject, updateTaskStatus, getUserDashboard } from '../controllers/taskController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/dashboard', protect, getUserDashboard);

router.route('/')
  .post(protect, admin, createTask);

router.route('/project/:projectId')
  .get(protect, getTasksByProject);

router.route('/:id')
  .patch(protect, updateTaskStatus);

export default router;
