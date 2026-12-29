const router = require('express').Router();
const Expense = require('../models/Expense');
router.use(require('../middleware/auth'));

router.get('/', async (req, res) => {
  res.json(await Expense.find({ userId: req.userId }));
});

router.post('/', async (req, res) => {
  const { title, amount, category, date } = req.body;
  const expense = await Expense.create({ title, amount, category, date, userId: req.userId });
  res.status(201).json(expense);
});

router.put('/:id', async (req, res) => {
  const { title, amount, category, date } = req.body;
  const expense = await Expense.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { title, amount, category, date },
    { returnDocument: 'after', runValidators: true }
  );
  if (!expense) return res.status(404).json({ message: 'Not found' });
  res.json(expense);
});

router.delete('/:id', async (req, res) => {
  const expense = await Expense.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  if (!expense) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
});

module.exports = router;