import logo from '../../assets/logo.png'
import * as S from './styles'

const Header = () => {
  return (
    <S.Header>
      <S.Container>
        <S.Brand>
          <S.Logo src={logo} alt="Imagem Agenda" />
          <S.Titulo>Agenda Virtual</S.Titulo>
        </S.Brand>

        <S.Nav>
          <a href="#">Entrar</a>
          <a href="#">Cadastrar</a>
        </S.Nav>
      </S.Container>
    </S.Header>
  )
}

export default Header
