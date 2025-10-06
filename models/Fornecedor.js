const { DataTypes } = require('sequelize')
const db = require('../db/conn') 

const Fornecedores = db.define('fornecedores',{
    codFornecedor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    contato: {
        type: DataTypes.STRING(100),
        allowNull: true // Pode ser preenchida posteriormente
    },
    telefone: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    endereco: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    cidade: {
        type: DataTypes.STRING(100),
        allowNull: true
    },
    estado: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    cep: {
        type: DataTypes.STRING(20),
        allowNull: true
    },
    pais: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    ativo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true // Por padrão, o fornecedor está ativo
    }
},{
    timestamps: true,
    tableName: 'fornecedores'
})

module.exports = Fornecedores