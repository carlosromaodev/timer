import { styled } from 'styled-components';

export const Layout = styled.div`
  max-width: 74rem;
  height: calc(100vh - 10rem) ;
  margin: 5rem auto;
  background: ${(props) => {
    return props.theme['gray-800'];
  }};
  padding: 2rem;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
`;
