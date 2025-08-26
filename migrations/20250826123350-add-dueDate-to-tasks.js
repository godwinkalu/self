'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('taskTables', 'userId');
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('taskTables', 'userId', {
      type: Sequelize.STRING,
      allowNull: true,
});
},
};