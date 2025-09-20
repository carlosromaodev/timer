import { Scroll, Timer } from 'phosphor-react';
import { NavLink } from 'react-router-dom';
import LogoIgnate from '../../assets/Logo.svg';
import { Cabecalho } from './style';

export function Headers() {
  return (
    <Cabecalho>
      <img src={LogoIgnate} alt="Ignite Logo" />

      <nav>
        <NavLink to="/" title="temporizador">
          {' '}
          <Timer size={24} />{' '}
        </NavLink>
        <NavLink to="/history" title="Historico">
          {' '}
          <Scroll size={24} />{' '}
        </NavLink>
      </nav>
    </Cabecalho>
  );
}
