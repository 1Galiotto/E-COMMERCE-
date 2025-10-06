const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Variacoes = db.define('variacoes',{
    codVariacao: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idProduto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'produtos',
            key: 'codProduto'
        },
    },
    nomeVariacao: {
        type: DataTypes.STRING,
        allowNull: false
    },
    valorAdicional: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false,
        defaultValue: 0.00
    }
},{
    timestamps: false,
    tableName: 'variacoes'
})

module.exports = Variacoes