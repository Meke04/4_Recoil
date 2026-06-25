import { useRecoilState } from "recoil";
import { novaTarefaState } from "../atoms/tarefasAtom";
import { useTarefa } from "../hooks/useTarefa";


function FormTarefa() {

    const {adicionarTarefa}=useTarefa();

    const [novaTarefa, setNovaTarefa] = useRecoilState(novaTarefaState);

    function handleSubmit(e) {
        e.preventDefault();
        if (!novaTarefa.text.trim()) return;
        adicionarTarefa(novaTarefa);
    }

    return (
        <form className="form-tarefa" onSubmit={handleSubmit}>
            <input type='text'
            placeholder='Nova Tarefa'
            value={novaTarefa.text}
            onChange={(e) => 
                setNovaTarefa({
                ...novaTarefa, text: e.target.value
                })
            }
            />
            <button 
                className="btn-enviar"
                type="submit"
            >
            Enviar</button>
        </form>
    );
}

export default FormTarefa;