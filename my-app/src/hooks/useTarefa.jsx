import { useSetRecoilState } from "recoil";
import { tarefasState, novaTarefaState } from "../atoms/tarefasAtom";


export const API_URL = "https://crudcrud.com/api/754f3fc013e9450b800a736e61b97e80/tarefas"

export function useTarefa () {
  const setTarefas = useSetRecoilState(tarefasState);
  const setNovaTarefa = useSetRecoilState(novaTarefaState);

  function excluirTarefa(_id){
    fetch(`${API_URL}/${_id}`, {
      method: "DELETE",
    })
    .then(() => {
      setTarefas((prev) =>
        prev.filter((tarefa) => tarefa._id !== _id)
      )
    })
  }
  function tarefaFeita(tarefa, e) {
  const feita = e.target.checked;
  setTarefas((prev) =>
    prev.map((item) =>
      item._id === tarefa._id
        ? { ...item, feita }
        : item
    )
  );

  fetch(`${API_URL}/${tarefa._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text: tarefa.text,
      feita: feita
    })
  });
}
  function adicionarTarefa (tarefa) {
    fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(tarefa)
    })
    .then(res => res.json())
    .then((dados) => {
      setTarefas((prev) => [...prev, dados]);
      setNovaTarefa({
        text: "",
        feita: false,
      });
    });
  }
  return {
    excluirTarefa,
    tarefaFeita,
    adicionarTarefa,
  };
}