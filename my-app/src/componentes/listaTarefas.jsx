import { memo } from "react";
import { useTarefa } from "../hooks/useTarefa";
import { useRecoilValue } from "recoil";
import { tarefasFiltradasState } from "../selectors/tarefasSelector";


function ListaTarefas () {
    const { excluirTarefa, tarefaFeita} = useTarefa(); 
    const tarefas = useRecoilValue(tarefasFiltradasState); 
    return (
        <ul>
            {tarefas.map((tarefa) => (
            <li key={tarefa._id}>
                <input type='checkbox' checked={tarefa.feita} onChange= {(e) => {tarefaFeita(tarefa, e);}}/>
                <span className={tarefa.feita ? "concluida" : ""}>
                {tarefa.text}
                </span>
                <button onClick = {() => { excluirTarefa(tarefa._id); }}>delete</button>
            </li>
            ))}
        </ul>
    );
} 
export default memo(ListaTarefas);