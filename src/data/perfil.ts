export type Perfil = {
    nome: string;
    curso: string;
    ano: string;
    interesses: string[];
    procuraEstagio: boolean;
  };

  export const perfil: Perfil = {
    nome: "Daniane Souza",
    curso: "DS",
    ano: "2º ano",
    interesses: ["React", "UX", "Jogos", "IA"],
    procuraEstagio: true,
  };