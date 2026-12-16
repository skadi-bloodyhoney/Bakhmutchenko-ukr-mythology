require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { sequelize } = require('./models');
const apiRoutes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'Ukrainian Mythology API' }));
app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ message: 'Маршрут не знайдено' }));
app.use(errorHandler);

async function start() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    app.listen(PORT, () => console.info(`Server running on http://localhost:${PORT}`));
  } catch (error) {
    console.error('Не вдалося підключитися до MySQL:', error.message);
    process.exit(1);
  }
}

start();
