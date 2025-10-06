const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Carrinho_item = db.define('carrinho_item',{
    codItem: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idCarrinho: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'carrinho',
            key: 'codCarrinho'
        },
    },
    idProduto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'produtos',
            key: 'codProduto'
        },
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
    tableName: 'carrinho_item'
})

module.exports = Carrinho_item