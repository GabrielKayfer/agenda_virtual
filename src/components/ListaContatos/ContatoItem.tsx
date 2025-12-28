import { useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'
import { remover, editar } from '../../store/reducers/contatos'
import * as S from './styles'

type ContatoProps = {
  id: number
  nome: string
  email: string
  telefone: string
  estaEditando: boolean
  iniciarEdicao: () => void
  finalizarEdicao: () => void
}

const ContatoItem = ({
  id,
  nome,
  email,
  telefone,
  estaEditando,
  iniciarEdicao,
  finalizarEdicao
}: ContatoProps) => {
  const dispatch = useDispatch()

  const [nomeEditado, setNomeEditado] = useState(nome)
  const [emailEditado, setEmailEditado] = useState(email)
  const [telefoneEditado, setTelefoneEditado] = useState(telefone)

  // 🔹 sincroniza estados locais quando os dados mudarem
  useEffect(() => {
    if (estaEditando) {
      setNomeEditado(nome)
      setEmailEditado(email)
      setTelefoneEditado(telefone)
    }
  }, [estaEditando, nome, email, telefone])

  const salvarEdicao = () => {
    dispatch(
      editar({
        id,
        nome: nomeEditado,
        email: emailEditado,
        telefone: telefoneEditado
      })
    )

    finalizarEdicao()
  }

  const cancelarEdicao = () => {
    setNomeEditado(nome)
    setEmailEditado(email)
    setTelefoneEditado(telefone)

    finalizarEdicao()
  }

  return (
    <S.AgendaLista>
      {estaEditando ? (
        <>
          <S.Campo
            type="text"
            value={nomeEditado}
            onChange={(e) => setNomeEditado(e.target.value)}
          />

          <S.Campo
            type="email"
            value={emailEditado}
            onChange={(e) => setEmailEditado(e.target.value)}
          />

          <S.Campo
            type="tel"
            value={telefoneEditado}
            onChange={(e) => setTelefoneEditado(e.target.value)}
          />

          <S.Opcoes>
            <S.BotaoSalvar onClick={salvarEdicao}>
              Salvar
            </S.BotaoSalvar>

            <S.BotaoCancelar onClick={cancelarEdicao}>
              Cancelar
            </S.BotaoCancelar>
          </S.Opcoes>
        </>
      ) : (
        <>
          <strong>{nome}</strong>
          <p>{email}</p>
          <p>{telefone}</p>

          <S.Opcoes>
            <S.BotaoEditar onClick={iniciarEdicao}>
              Editar
            </S.BotaoEditar>

            <S.BotaoRemover onClick={() => dispatch(remover(id))}>
              Remover
            </S.BotaoRemover>
          </S.Opcoes>
        </>
      )}
    </S.AgendaLista>
  )
}

export default ContatoItem
