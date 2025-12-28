import { useSelector } from 'react-redux'
import { useState } from 'react'
import type { RootState } from '../../store'
import ContatoItem from './ContatoItem'

import * as S from './styles'

const ListaContatos = () => {
  const contatos = useSelector((state: RootState) => state.contatos.itens)

  const [idContatoEditando, setIdContatoEditando] = useState<number | null>(null)

  return (
    <S.Section>
      <S.Titulo>Minha Agenda</S.Titulo>
      <ul>
        {contatos.map((contato) => (
          <ContatoItem
            key={contato.id}
            id={contato.id}
            nome={contato.nome}
            email={contato.email}
            telefone={contato.telefone}
            estaEditando={idContatoEditando === contato.id}
            iniciarEdicao={() => setIdContatoEditando(contato.id)}
            finalizarEdicao={() => setIdContatoEditando(null)}
          />
        ))}
      </ul>
    </S.Section>
  )
}

export default ListaContatos
