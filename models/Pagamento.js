const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Pagamento = db.define('pagamento',{
    codPagamento: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    idPedido: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'pedidos',
            key: 'codPedido'
        },
    },
    metodoPagamento: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    statusPagamento: {
        type: DataTypes.ENUM('pendente', 'concluido', 'falhou', 'cancelado'),
        allowNull: false,
        defaultValue: 'pendente'
    },
    valorPago: {
        type: DataTypes.DECIMAL(10,2),
        allowNull: false
    },
    dataPagamento: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    detalhesPagamento: {
        type: DataTypes.TEXT,
        allowNull: true
    }
},{
    timestamps: false,
    tableName: 'pagamento'
})

module.exports = Pagamento