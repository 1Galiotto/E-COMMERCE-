const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Produto_imagem = db.define('produto_imagens',{
    codImagem: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idProduto: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'produtos',
            key: 'codProduto'
        },
    },
    urlImagem: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: true
    },
    ordemExibicao: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0
    }
},{
    timestamps: false,
    tableName: 'produto_imagens'
})

module.exports = Produto_imagem