import { Router } from 'express';
import Equipment from '../models/Equipment.js';

const router = Router();
const pick = ({ name, type, status } = {}) => ({ name, type, status });
const broadcast = (req, event, data) => req.app.get('io').emit(event, data);
const notFound = (res) => res.status(404).json({ message: 'Item not found' });

router.get('/', async (req, res) => {
  res.json(await Equipment.find().sort({ createdAt: -1 }));
});

router.post('/', async (req, res) => {
  const item = await Equipment.create(pick(req.body));
  broadcast(req, 'equipment:saved', item);
  res.status(201).json(item);
});

router.put('/:id', async (req, res) => {
  const item = await Equipment.findByIdAndUpdate(req.params.id, pick(req.body), {
    new: true,
    runValidators: true,
  });
  if (!item) return notFound(res);
  broadcast(req, 'equipment:saved', item);
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  const item = await Equipment.findByIdAndDelete(req.params.id);
  if (!item) return notFound(res);
  broadcast(req, 'equipment:deleted', item.id);
  res.status(204).end();
});

export default router;
