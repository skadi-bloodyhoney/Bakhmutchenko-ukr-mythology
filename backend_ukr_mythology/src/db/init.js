// Ініціалізація бази для хостингу (BL-17): створює таблиці з database/schema.sql
// і додає тестові дані з database/seed.sql, якщо каталог порожній.
// Запуск: npm run db:init (на Railway — як Pre-deploy Command).
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const logger = require('../config/logger');

const DB_DIR = path.join(__dirname, '..', '..', 'database');

// Назву бази задає хостинг (DB_NAME), тому рядки CREATE DATABASE і USE пропускаємо.
function readSql(file) {
  return fs
    .readFileSync(path.join(DB_DIR, file), 'utf8')
    .split('\n')
    .filter((line) => !/^\s*(CREATE DATABASE|USE)\b/i.test(line))
    .join('\n');
}

async function main() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    charset: 'utf8mb4',
    allowPublicKeyRetrieval: true, // див. src/config/database.js
    multipleStatements: true,
  });

  try {
    await connection.query(readSql('schema.sql'));
    logger.info('Schema is ready');

    const [rows] = await connection.query('SELECT COUNT(*) AS count FROM mythological_objects');
    if (rows[0].count === 0) {
      await connection.query(readSql('seed.sql'));
      logger.info('Seed data inserted');
    } else {
      logger.info('Seed skipped', { existingObjects: rows[0].count });
    }
  } finally {
    await connection.end();
  }
}

main().catch((error) => {
  logger.error('Database init failed', { error: error.name, stack: error.stack });
  process.exitCode = 1;
});
