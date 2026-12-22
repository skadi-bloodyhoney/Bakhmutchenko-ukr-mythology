const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    dialect: 'mysql',
    logging: false,

    dialectOptions: {
      charset: 'utf8mb4',
      // mysql2 ≥ 3.27 без TLS не запитує ключ MySQL для caching_sha2_password, і після
      // перезапуску бази вхід не вдається. База доступна лише у внутрішній мережі.
      allowPublicKeyRetrieval: true,
    },

    define: {
      charset: 'utf8mb4',
      collate: 'utf8mb4_unicode_ci',
    },
  }
);

module.exports = sequelize;
