const { version } = require('../package.json');

// GET /api/info
function getInfo(req, res) {
  res.json({
    name: 'GameVault',
    description: 'Video game catalog with a JSON API',
    team: ['Jomart Akylbek', 'Saitov Islambek'],
    group: 'IT-2507',
    version,
  });
}

module.exports = { getInfo };
