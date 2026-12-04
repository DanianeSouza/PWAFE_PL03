import { useNavigate } from "react-router-dom";

function DetalhesPage() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 shadow-lg">
        <h1 className="text-3xl font-bold text-slate-800">Daniane Christyni Souza Da Silva</h1>


        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-700">Sobre mim</h2>

          <p className="mt-3 leading-7 text-slate-600">
            Tenho 23 anos e sou estudante de Desenvolvimento de Software. Tenho interesse em desenvolvimento Web, React, Inteligência Artificial e experiência de utilizador.
          </p>

          <p className="mt-3 leading-7 text-slate-600">
            Estou sempre em busca de novos desafios e oportunidades para aprender e crescer profissionalmente.
          </p>


          <p className="mt-3 leading-7 text-slate-600">
            Atualmente, estou à procura de um estágio na área de desenvolvimento de software, onde possa aplicar meus conhecimentos e contribuir para o sucesso da empresa.
          </p>
          
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-700">Contatos</h2>

          <p className="mt-3 leading-7 text-slate-600">
            <strong>Telefone:</strong> (41) 9 9999-9999
          </p>

          <p className="mt-3 leading-7 text-slate-600">
            <strong>E-mail:</strong> daniane.silva@example.com
          </p>

            <p className="mt-3 leading-7 text-slate-600">
            <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/daniane-silva" className="text-blue-600 hover:underline">linkedin.com/in/daniane-silva</a>
          </p>
        </div>

        <button
          onClick={() => navigate(-2)}
          className="mt-8 rounded-full bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800">
          ← Voltar
        </button>
        
      </div>
    </main>
  );
}

export default DetalhesPage;