const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Cupon_usos = db.define('cupon_usos',{
    codUso: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codCupon: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    codUsuario: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dataUso: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
},{
    timestamps: false,
    tableName: 'cupon_usos'
})

module.exports = Cupon_usos