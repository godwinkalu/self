'use strict';

const { sequelize } = require('../models');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('tasktables', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID
      },
     
     title: {
        type: Sequelize.STRING
      },
      duedata: {
        type: Sequelize.DATE
      },
      userId:{
      type:sequelize.UUID,
      References:{model: "userTable", key:"id" },
      allowNull:false,
     },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('tasktables');
  }
};