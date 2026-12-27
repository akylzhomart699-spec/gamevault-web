// Allows only positive whole numbers that fit the PostgreSQL INTEGER type
function validateId(req, res, next) {
  const { id } = req.params;
  if (!/^\d+$/.test(id) || Number(id) < 1 || Number(id) > 2147483647) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  next();
}

module.exports = validateId;
