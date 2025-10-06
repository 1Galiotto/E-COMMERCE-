const { DataTypes } = require('sequelize')
const db = require('../db/conn') 

const Produto_Fornecedor = db.define('produto_fornecedor',{
    codProdutoFornecedor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codProduto: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    codFornecedor: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    precoCusto: {
        type: DataTypes.DECIMAL(10,2), // Preço de custo
        allowNull: false
    },
    dataUltimaCompra: {
        type: DataTypes.DATE,
        allowNull: true // Pode ser preenchida posteriormente
    }
},{
    timestamps: true,
    tableName: 'produto_fornecedor'
})

module.exports = Produto_Fornecedor