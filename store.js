import { createStore } from "redux";

const estadoInicial = {
  carrinho: []
};

function carrinhoReducer(state = estadoInicial, action) {
  switch (action.type) {
    case "ADICIONAR_ITEM":
      return { ...state, carrinho: [...state.carrinho, action.produto] };

    case "REMOVER_ITEM":
      return {
        ...state,
        carrinho: state.carrinho.filter(p => p.id !== action.produto.id)
      };

    case "LIMPAR_CARRINHO":
      return { ...state, carrinho: [] };

    default:
      return state;
  }
}

const store = createStore(carrinhoReducer);
export default store;
