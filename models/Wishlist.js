const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Wishlist = db.define('wishlist',{
    codWishlist: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    codUsuario: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    codProduto: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dataAdicionado: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    }
},{
    timestamps: false,
    tableName: 'wishlist'
})

module.exports = Wishlist