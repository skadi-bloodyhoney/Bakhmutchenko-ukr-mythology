const sequelize = require('../config/database');
const Category = require('./Category');
const Region = require('./Region');
const Source = require('./Source');
const MythologicalObject = require('./MythologicalObject');

Category.hasMany(MythologicalObject, { foreignKey: 'categoryId' });
MythologicalObject.belongsTo(Category, { foreignKey: 'categoryId' });
Region.hasMany(MythologicalObject, { foreignKey: 'regionId' });
MythologicalObject.belongsTo(Region, { foreignKey: 'regionId' });
MythologicalObject.belongsToMany(Source, { through: 'mythological_object_sources' });
Source.belongsToMany(MythologicalObject, { through: 'mythological_object_sources' });

module.exports = { sequelize, Category, Region, Source, MythologicalObject };
