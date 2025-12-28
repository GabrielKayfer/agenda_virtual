import { Provider } from 'react-redux'
import { ContainerPrincipal } from './styles/Layout'
import { store } from './store'

import Header from './components/Header'
import FormContato from './components/FormContato'
import ListaContato from './components/ListaContatos/ListaContatos'

import EstiloGlobal from './styles/GlobalStyles'

function App() {
  return (
    <Provider store={store}>
      <EstiloGlobal />
      <Header />
      <ContainerPrincipal>
        <FormContato />
        <ListaContato />
      </ContainerPrincipal>
    </Provider>
  )
}

export default App
