export default function Home() {
  const steps = [
    {
      title: "Passo 1: Criar um repositório no GitHub",
      description:
        "Acesse github.com, faça login e clique em 'New repository'. Dê um nome ao repositório e clique em 'Create repository'.",
    },
    {
      title: "Passo 2: Inicializar o Git no projeto",
      description:
        "Na pasta do projeto, abra o terminal e execute o comando abaixo:",
      command: "git init",
      note: "Inicializa o Git dentro da pasta do projeto",
    },
    {
      title: "Passo 3: Verificar repositório conectado",
      description:
        "Para verificar se há algum repositório remoto conectado ao projeto:",
      command: "git remote -v",
    },
    {
      title: "Passo 4: Conectar ao repositório criado",
      description:
        "Conecte seu projeto local ao repositório do GitHub:",
      command:
        'git remote add origin https://github.com/usuario/repositorio',
      note:
        "Substitua 'usuario' pelo seu nome de usuário e 'repositorio' pelo nome do seu repositório",
    },
    {
      title: "Passo 5: Remover repositório (se necessário)",
      description:
        "Caso precise remover um repositório conectado para adicionar outro:",
      command: "git remote remove origin",
      note:
        "Após remover, conecte no novo repositório usando o comando do passo 4",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="max-w-3xl w-full bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Guia GitHub - Passo a Passo
        </h1>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition"
            >
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {step.title}
              </h2>

              <p className="text-gray-600 mb-3">{step.description}</p>

              {step.command && (
                <pre className="bg-gray-900 text-green-400 p-3 rounded-lg overflow-x-auto text-sm">
                  <code>{step.command}</code>
                </pre>
              )}

              {step.note && (
                <p className="text-sm text-gray-500 mt-2 italic">
                  {step.note}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}