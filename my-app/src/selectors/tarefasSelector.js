import { selector } from "recoil";
import { tarefasState, filterState } from "../atoms/tarefasAtom";

export const tarefasFiltradasState = selector({
  key: "tarefasFiltradasState",
  get: ({ get }) => {
    const tarefas = get(tarefasState);
    const filter = get(filterState);

    if (filter === "feitas") {
      return tarefas.filter((tarefa) => tarefa.feita);
    }

    if (filter === "pendentes") {
      return tarefas.filter((tarefa) => !tarefa.feita);
    }

    return tarefas;
  },
});