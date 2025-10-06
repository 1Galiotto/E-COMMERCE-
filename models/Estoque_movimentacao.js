const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Estoque_movimentacao = db.define('estoque_movimentacao',{
    codMovimentacao: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idEstoque: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'estoques',
            key: 'codEstoque'
        }
    },
    idProduto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'produtos',
            key: 'codProduto'
        }
    },
    quantidade: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tipoMovimentacao: {
        type: DataTypes.ENUM('entrada', 'saida'),
        allowNull: false
    },
    dataMovimentacao: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    descricao: {
        type: DataTypes.STRING(255),
        allowNull: true
    }
},{
    timestamps: false,
    tableName: 'estoque_movimentacao'
})

module.exports = Estoque_movimentacao