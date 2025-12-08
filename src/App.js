import Header from './componentes/header';
import Pesquisa from './componentes/pesquisa';
import styled from 'styled-components';
import UltimosLancamentos from './componentes/ultimosLancamentos';

const AppContainer = styled.div`
    width: 100vw;
    height: 100vh;
    background-image: linear-gradient(90deg, #002F52 35%, #326589);

  li {
    list-style: none;
  }
`

function App() {
  return (
    <AppContainer>
      <Header/>
      <Pesquisa/>
      <UltimosLancamentos/>
    </AppContainer>
  );
}

export default App;