'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class tasktable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  const{v4:uuidv4}=require("uuid")
  tasktable.init({
    id:{type:DataTypes.UUID,primaryKey:true,defaultValue:uuidv4},
    userId:{type:DataTypes.UUID,references:"userTable", key:"id"},
    title: DataTypes.STRING,
    dueDate: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'tasktable',
  });
  return tasktable;
};