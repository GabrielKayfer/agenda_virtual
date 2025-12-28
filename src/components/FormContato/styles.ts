import styled from 'styled-components'

export const Section = styled.section`
  flex: 1;
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`

export const Titulo = styled.h2`
  margin-bottom: 16px;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
`

export const FormDiv = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 12px;
`

export const Label = styled.label`
  margin-bottom: 4px;
  font-weight: 600;
`

export const Campo = styled.input`
  padding: 8px;
  font-size: 14px;
  border: 1px solid #ccc;
  border-radius: 4px;

  &:focus {
    outline: none;
    border-color: rgb(5, 5, 70);
  }
`

export const BotaoSalvar = styled.button`
  align-self: flex-start;

  background-color: rgb(5, 5, 70);
  color: white;
  border: none;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: bold;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #1a1a80;
  }
`
