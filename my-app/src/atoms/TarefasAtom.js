import { atom } from "recoil";

export const tarefasState = atom({
    key: "tarefasState",
    default: [],
});

export const novaTarefaState = atom({
    key:"novaTarefaState",
    default: {
        text: "",
        feita: false,
    },
});

export const filterState = atom({
    key: "filterState",
    default: "todas",
});