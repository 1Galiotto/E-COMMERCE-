const { DataTypes } = require('sequelize')
const db = require('../db/conn') 

const Categoria = db.define('categorias',{
    codCategoria: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    categoria_pai_id: {
        type: DataTypes.INTEGER,
        allowNull: true
    },
    ativo: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    }
},{
    timestamps: false,
    tableName: 'categorias'
})

module.exports = Categoria