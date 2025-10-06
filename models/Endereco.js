const { DataTypes } = require('sequelize')
const db = require('../db/conn') 

const Endereco = db.define('enderecos',{
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'usuarios',
            key: 'codUsuario'
        }
    },
    tipo: {
        type: DataTypes.ENUM('cobranca', 'entrega'),
        allowNull: false
    },
    cep: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    logradouro: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    numero: {
        type: DataTypes.STRING(20),
        allowNull: false
    },
    complemento: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    bairro: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    cidade: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    estado: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    pais: {
        type: DataTypes.STRING(50),
        allowNull: false
    }
},{
    timestamps: false,
    tableName: 'enderecos'
})

module.exports = Endereco