const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Cupons = db.define('cupons',{
    codCupon: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codigo: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    },
    descricao: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    tipoDesconto: {
        type: DataTypes.ENUM('percentual', 'valor_fixo'),
        allowNull: false
    },
    valorDesconto: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    valorMinimoCompra: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: true
    },
    dataValidade: {
        type: DataTypes.DATE,
        allowNull: true
    },
    usoUnicoPorUsuario: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
    ativo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
},{
    timestamps: false,
    tableName: 'cupons'
})

module.exports = Cupons