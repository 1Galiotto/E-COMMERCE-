const { DataTypes } = require('sequelize')
const db = require('../db/conn') 

const Produto = db.define('produto',{
    codProduto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idFornecedor: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'fornecedores',
            key: 'codFornecedor'
        }
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    preco: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    preco_promocional: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: true
    },
    sku: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    estoque: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    },
    idCategoria: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categorias',
            key: 'codCategoria'
        }
    },
    peso: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: true
    },
    altura: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: true
    },
    largura: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: true
    },
    comprimento: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: true
    },
    ativo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
},{
    timestamps: true,
    tableName: 'produtos'
})

module.exports = Produto