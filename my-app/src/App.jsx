import { useEffect } from 'react'
import './App.css'
import { useSetRecoilState } from 'recoil';
import FormTarefa from './componentes/formTarefa';
import FiltrosTarefas from './componentes/filtrosTarefas';
import ListaTarefas from './componentes/listaTarefas';
import { API_URL } from './hooks/useTarefa';
import { tarefasState } from './atoms/tarefasAtom';
    
function App() {
  const setTarefas = useSetRecoilState(tarefasState);

  useEffect (() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(dados => setTarefas(dados))
      .catch((erro) => console.error("erro ao buscar tarefa"));
  }, [setTarefas]);

  return (
  <>
    <h1>Lista de tarefas</h1>
    
    <FormTarefa />

    <FiltrosTarefas />

    <ListaTarefas />

  </>
  );
}
export default App;
