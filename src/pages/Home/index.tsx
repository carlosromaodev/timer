import { Play } from 'phosphor-react';
import {
  CountStartButton,
  FormContainer,
  InputNumber,
  InputTask,
  LayoutHome,
  Separator,
  TimerContainer,
} from './style';

export function Home() {
  return (
    <LayoutHome>
      <FormContainer action="">
        <div>
          <label htmlFor="tarefa"> Vou Trabalhar em</label>
          <InputTask placeholder="De um nomepara seu projecto" type="text" />
          <label htmlFor="tempo">Durante</label>
          <InputNumber placeholder="00" type="number" />
          <span>minutos</span>
        </div>

        <TimerContainer>
          <span>0</span>
          <span>0</span>
          <Separator>:</Separator>
          <span>0</span>
          <span>0</span>
        </TimerContainer>

        <CountStartButton disabled type="submit">
          <Play size={24} /> começar
        </CountStartButton>
      </FormContainer>
    </LayoutHome>
  );
}
