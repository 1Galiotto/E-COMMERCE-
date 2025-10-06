const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Pedido_item = db.define('pedido_item',{
    codItem: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codPedido: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    codProduto: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precoUnitario: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    precoTotal: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'pedido_item'
})

module.exports = Pedido_item