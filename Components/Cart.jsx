import React from "react";
import { useSelector, useDispatch } from "react-redux";

function Cart() {
  const carrinho = useSelector((state) => state.carrinho);
  const dispatch = useDispatch();

  const removerItem = (livro) => {
    dispatch({ type: "REMOVER_ITEM", produto: livro });
  };

  const limparCarrinho = () => {
    dispatch({ type: "LIMPAR_CARRINHO" });
  };

  return (
    <div>
      <h2>🛒 Carrinho</h2>
      {carrinho.length === 0 ? (
        <p>Seu carrinho está vazio.</p>
      ) : (
        <ul>
          {carrinho.map((livro) => (
            <li key={livro.id}>
              {livro.nome} - R$ {livro.preco.toFixed(2)}
              <button onClick={() => removerItem(livro)}>Remover</button>
            </li>
          ))}
        </ul>
      )}

      {carrinho.length > 0 && (
        <button className="remover" onClick={limparCarrinho}>
          Limpar Carrinho
        </button>
      )}
    </div>
  );
}

export default Cart;
