import styled from "styled-components";

export const Section = styled.section`
    flex: 2;
    background: white;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`

export const Campo = styled.input`
  padding: 8px;
  font-size: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;

  &:focus {
    outline: none;
    border-color: rgb(5, 5, 70);
  }
`

export const Titulo = styled.h2`
margin-bottom: 16px;

`

export const AgendaLista = styled.li`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #f4f4f4;
    padding: 10px;
    margin-bottom: 8px;
    border-radius: 4px;
}
`

export const Botao = styled.button`
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }
`
export const BotaoRemover = styled(Botao)`
  background-color: #e74c3c;
  color: #fff;
`

export const BotaoCancelar = styled(Botao)`
  background-color: #e74c3c;
  color: #fff;
`

export const BotaoEditar = styled(Botao)`
  background-color: #f1c40f;
  color: #2c3e50;
`

export const BotaoSalvar = styled(Botao)`
  background-color:rgb(5, 5, 70);
  color: #fff;
`
export const Opcoes = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;  /* horizontal */
`
