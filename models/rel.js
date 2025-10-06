const Usuario = require('./Usuario');
const Pedido = require('./Pedido');
const Produto = require('./Produto');
const ItemPedido = require('./ItemPedido');
const Entrega = require('./Entrega');
const Estoque = require('./Estoque');
const Endereco = require('./Endereco');
const Categoria = require('./Categoria');
const ProdutoImagem = require('./Produto_imagem');
const Variacoes = require('./Variacoes');
const Avaliacao = require('./Avaliacao');
const Carrinho = require('./Carrinho');
const CarrinhoItem = require('./Carrinho_item');
const PedidoItem = require('./Pedido_item');
const Pagamento = require('./Pagamento');
const Fornecedor = require('./Fornecedor');
const CuponUso = require('./Cupon_uso');
const Cupons = require('./Cupons');
const Wishlist = require('./Wishlist');
const EstoqueMovimentacao = require('./Estoque_movimentacao');
const ProdutoFornecedor = require('./produto_fornecedor');
const Configuracoes = require('./Configuracao');

// -------------------------------------------------------------------------
// 1. RELACIONAMENTOS USUÁRIO
// -------------------------------------------------------------------------

// USUÁRIO <-> PEDIDO (1:N)
Usuario.hasMany(Pedido, { 
    foreignKey: 'idUsuario', 
    as: 'pedidosUsuario', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Pedido.belongsTo(Usuario, { 
    foreignKey: 'idUsuario', 
    as: 'usuarioPedido' 
});

// USUÁRIO <-> ENDEREÇO (1:N)
Usuario.hasMany(Endereco, { 
    foreignKey: 'idUsuario', 
    as: 'enderecosUsuario', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Endereco.belongsTo(Usuario, { 
    foreignKey: 'idUsuario', 
    as: 'usuarioEndereco' 
});

// USUÁRIO <-> AVALIAÇÃO (1:N)
Usuario.hasMany(Avaliacao, { 
    foreignKey: 'idUsuario', 
    as: 'avaliacoesUsuario', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Avaliacao.belongsTo(Usuario, { 
    foreignKey: 'idUsuario', 
    as: 'usuarioAvaliacao' 
});

// USUÁRIO <-> CARRINHO (1:1)
Usuario.hasOne(Carrinho, { 
    foreignKey: 'idUsuario', 
    as: 'carrinhoUsuario', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Carrinho.belongsTo(Usuario, { 
    foreignKey: 'idUsuario', 
    as: 'usuarioCarrinho' 
});

// -------------------------------------------------------------------------
// 2. RELACIONAMENTOS PEDIDO
// -------------------------------------------------------------------------

// PEDIDO <-> ITEM_PEDIDO (1:N)
Pedido.hasMany(ItemPedido, { 
    foreignKey: 'idPedido', 
    as: 'itensPedido', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
ItemPedido.belongsTo(Pedido, { 
    foreignKey: 'idPedido', 
    as: 'pedidoItem' 
});

// PEDIDO <-> ENTREGA (1:1)
Pedido.hasOne(Entrega, { 
    foreignKey: 'idPedido', 
    as: 'entregaPedido', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Entrega.belongsTo(Pedido, { 
    foreignKey: 'idPedido', 
    as: 'pedidoEntrega' 
});

// PEDIDO <-> PAGAMENTO (1:1)
Pedido.hasOne(Pagamento, { 
    foreignKey: 'idPedido', 
    as: 'pagamentoPedido', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Pagamento.belongsTo(Pedido, { 
    foreignKey: 'idPedido', 
    as: 'pedidoPagamento' 
});

// -------------------------------------------------------------------------
// 3. RELACIONAMENTOS PRODUTO
// -------------------------------------------------------------------------

// PRODUTO <-> CATEGORIA (N:1)
Produto.belongsTo(Categoria, { 
    foreignKey: 'idCategoria', 
    as: 'categoriaProduto' 
});
Categoria.hasMany(Produto, { 
    foreignKey: 'idCategoria', 
    as: 'produtosCategoria' 
});

// PRODUTO <-> IMAGEM (1:N)
Produto.hasMany(ProdutoImagem, { 
    foreignKey: 'idProduto', 
    as: 'imagensProduto', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
ProdutoImagem.belongsTo(Produto, { 
    foreignKey: 'idProduto', 
    as: 'produtoImagem' 
});

// PRODUTO <-> VARIAÇÕES (1:N)
Produto.hasMany(Variacoes, { 
    foreignKey: 'idProduto', 
    as: 'variacoesProduto', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Variacoes.belongsTo(Produto, { 
    foreignKey: 'idProduto', 
    as: 'produtoVariacao' 
});

// PRODUTO <-> AVALIAÇÃO (1:N)
Produto.hasMany(Avaliacao, { 
    foreignKey: 'idProduto', 
    as: 'avaliacoesProduto', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
Avaliacao.belongsTo(Produto, { 
    foreignKey: 'idProduto', 
    as: 'produtoAvaliacao' 
});

// PRODUTO <-> FORNECEDOR (N:M)
Produto.belongsToMany(Fornecedor, { 
    through: ProdutoFornecedor, 
    foreignKey: 'idProduto', 
    as: 'fornecedoresProduto' 
});
Fornecedor.belongsToMany(Produto, { 
    through: ProdutoFornecedor, 
    foreignKey: 'idFornecedor', 
    as: 'produtosFornecedor' 
});

// -------------------------------------------------------------------------
// 4. RELACIONAMENTOS CARRINHO
// -------------------------------------------------------------------------

// CARRINHO <-> ITEM_CARRINHO (1:N)
Carrinho.hasMany(CarrinhoItem, { 
    foreignKey: 'idCarrinho', 
    as: 'itensCarrinho', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
CarrinhoItem.belongsTo(Carrinho, { 
    foreignKey: 'idCarrinho', 
    as: 'carrinhoItem' 
});

// -------------------------------------------------------------------------
// 5. RELACIONAMENTOS ESTOQUE
// -------------------------------------------------------------------------

// ESTOQUE <-> MOVIMENTAÇÃO (1:N)
Estoque.hasMany(EstoqueMovimentacao, { 
    foreignKey: 'idEstoque', 
    as: 'movimentacoesEstoque', 
    onDelete: 'CASCADE', 
    onUpdate: 'CASCADE' 
});
EstoqueMovimentacao.belongsTo(Estoque, { 
    foreignKey: 'idEstoque', 
    as: 'estoqueMovimentacao' 
});

module.exports = {
    Usuario,
    Pedido,
    Produto,
    ItemPedido,
    Entrega,
    Estoque,
    Endereco,
    Categoria,
    ProdutoImagem,
    Variacoes,
    Avaliacao,
    Carrinho,
    CarrinhoItem,
    PedidoItem,
    Pagamento,
    Fornecedor,
    CuponUso,
    Cupons,
    Wishlist,
    EstoqueMovimentacao,
    ProdutoFornecedor,
    Configuracoes,
};