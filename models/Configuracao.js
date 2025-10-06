const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Configuracoes = db.define('Configuracoes', {
    titulo_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    telefone_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    endereco_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cidade_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    estado_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    cep_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pais_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    moeda_loja: {
        type: DataTypes.STRING,
        allowNull: false
    },
    icone_loja: {
        type: DataTypes.STRING,
        allowNull: true
    },
    logo_loja: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    tableName: 'configuracoes',
    timestamps: false
})

module.exports = Configuracoes