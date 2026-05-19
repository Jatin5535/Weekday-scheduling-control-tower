import express from 'express';
import { applyOutcome, createCase, listCases, updateCase } from '../controllers/caseController.js';

const router = express.Router();

router.get('/', listCases);
router.post('/', createCase);
router.patch('/:id', updateCase);
router.patch('/:id/outcome', applyOutcome);

export default router;
