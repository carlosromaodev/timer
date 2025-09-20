import styled from 'styled-components';

export const LayoutHome = styled.main`
  display: flex; // Organiza os elementos em linha
  align-items: center; // Centraliza os itens verticalmente
  justify-content: center; // Centraliza os itens horizontalmente
  flex-direction: column; // Organiza os elementos em coluna

  form {
    display: flex;
    align-items: center;
    flex-direction: column;
    gap: 3.5rem; // Espaçamento entre os elementos do formulário
  }
`;

// Container do formulário
export const FormContainer = styled.form`
  display: flex;
  align-items: center;
  font-size: 1.125rem;
  font-weight: bold;
  justify-content: center;
  flex-direction: column;
  gap: 0.5rem; // Espaçamento entre elementos
  width: 100%; // Ocupa toda a largura disponível
  color: ${(props) => props.theme['gray-100']}; 
  flex-wrap: wrap; // Permite quebra de linha dos elementos
`;

export const BaseInput = styled.input`
  background: transparent;
  border: 0;
  height: 2.5rem;
  border-bottom: 2px solid ${(props) => props.theme['gray-500']};
  font-weight: bold;
  font-size: 1.125rem;
  padding: 0 0.5rem;
  color: ${(props) => props.theme['gray-100']};

  &::placeholder {
    color: ${(props) => props.theme['gray-500']};
  }

  &:focus {
    box-shadow: none;
    border-color: ${(props) => props.theme['green-500']};;
  }
`;

export const InputTask = styled(BaseInput)`
  flex: 1;

`;
export const InputNumber = styled(BaseInput)`
  width: 4rem;
`;

// Container do timer
export const TimerContainer = styled.div`
  font-family: 'Roboto Mono', monospace; // Fonte monoespaçada para números
  font-size: 10rem; // Tamanho grande para os números
  line-height: 8rem; // Altura da linha
  color: ${(props) => props.theme['gray-100']}; // Cor usando tema

  display: flex;
  gap: 1rem; // Espaçamento entre os números

  span {
    background: ${(props) => props.theme['gray-700']}; // Fundo dos números
    padding: 2rem 1rem; // Espaçamento interno
    border-radius: 8px; // Bordas arredondadas
  }
`;

// Separador (provavelmente os dois pontos do timer)
export const Separator = styled.div`
  padding: 2rem 0;
  color: ${(props) => props.theme['green-500']}; // Cor verde do tema
  width: 4rem;
  overflow: hidden; // Esconde conteúdo que ultrapassa as dimensões
  display: flex;
  justify-content: center; // Centraliza horizontalmente
`;

export const CountStartButton = styled.button`
  width: 60%;
  border: 0;
  padding: 1rem;
  border-radius: 8px;  align-items: center;


  display: fex;
  align-items: center;
  justify-content: center ;

  gap: 0.5rem;
  font-weight: bold;

  cursor: pointer;
  background: ${(props) => {
    return props.theme['green-500'];
  }};
  color: ${(props) => props.theme['gray-100']};

&:not(:disabled):hover {
  background: ${(props) => props.theme['green-700']};
}

&:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}
`;
