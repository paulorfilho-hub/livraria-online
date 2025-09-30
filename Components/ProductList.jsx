import React from "react";
import { useDispatch } from "react-redux";

const livros = [
  { id: 1, nome: "Clean Code", preco: 89.90 },
  { id: 2, nome: "JavaScript: The Good Parts", preco: 59.90 },
  { id: 3, nome: "Engenharia de Software", preco: 120.00 },
  { id: 4, nome: "Introdução a Algoritmos", preco: 150.00 }
];

function ProductList() {
  const dispatch = useDispatch();

  const adicionarAoCarrinho = (livro) => {
    dispatch({ type: "ADICIONAR_ITEM", produto: livro });
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>📚 Lista de Produtos</h2>
      <ul>
        {livros.map((livro) => (
          <li key={livro.id} style={{ margin: "8px 0" }}>
            {livro.nome} - R$ {livro.preco.toFixed(2)}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => adicionarAoCarrinho(livro)}
            >
              Adicionar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductList;
