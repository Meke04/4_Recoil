import { useRecoilState } from "recoil";
import { filterState } from "../atoms/tarefasAtom";

function FilterTarefas () {
    const [filter, setFilter] = useRecoilState(filterState);
    return (
        <div>
        <button onClick={() => setFilter("todas")}>Todas</button>
        <button onClick={() => setFilter("pendentes")}>Pendentes</button>
        <button onClick={() => setFilter("feitas")}>Concluidas</button>
        </div>
    );
}
export default FilterTarefas;