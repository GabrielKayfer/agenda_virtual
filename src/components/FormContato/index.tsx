import { useState } from 'react'
import type { FormEvent } from 'react'
import { useDispatch } from 'react-redux'

import type { Contato } from '../../models/Contato'
import { adicionar } from '../../store/reducers/contatos'

import * as S from './styles'



const FormContato = () => {
  const dispatch = useDispatch()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const aoCadastrar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault()

    dispatch(
      adicionar({
        id: Date.now(),
        nome,
        email,
        telefone
      })
    )

    setNome('')
    setEmail('')
    setTelefone('')
  }

  return (
    <S.Section>
      <S.Titulo>Adicionar contato</S.Titulo>

      <S.Form onSubmit={aoCadastrar}>
        <S.FormDiv>
          <S.Label htmlFor="nome">Nome completo</S.Label>
          <S.Campo
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </S.FormDiv>

        <S.FormDiv>
          <S.Label htmlFor="email">E-mail</S.Label>
          <S.Campo
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </S.FormDiv>

        <S.FormDiv>
          <S.Label htmlFor="telefone">Telefone</S.Label>
          <S.Campo
            id="telefone"
            type="tel"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required
          />
        </S.FormDiv>

        <S.BotaoSalvar type="submit">Salvar</S.BotaoSalvar>
      </S.Form>
    </S.Section>
  )
}

export default FormContato
