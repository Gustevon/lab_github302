export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-green-400">
          Guia de Configuração do Git
        </h1>

        {/* Passo 1 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">1 - Instalar o Git via Terminal</h2>
          <p className="mb-2 text-gray-300">
            Execute o comando abaixo no terminal:
          </p>

          <pre className="bg-black p-4 rounded-lg overflow-x-auto">
            <code>winget install --id Git.Git -e --source winget</code>
          </pre>
        </section>

        {/* Passo 1.1 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            1.1 - Reiniciar o Visual Studio Code
          </h2>
          <p className="text-gray-300">
            Após a instalação do Git, reinicie o VS Code para garantir que tudo funcione corretamente.
          </p>
        </section>

        {/* Passo 2 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            2 - Verificar a versão do Git
          </h2>
          <p className="mb-2 text-gray-300">
            Confirme se o Git foi instalado corretamente:
          </p>

          <pre className="bg-black p-4 rounded-lg overflow-x-auto">
            <code>git --version</code>
          </pre>
        </section>

        {/* Passo 3 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">
            3 - Configurar Identidade
          </h2>
          <p className="mb-2 text-gray-300">
            Configure seu nome de usuário e e-mail:
          </p>

          <pre className="bg-black p-4 rounded-lg overflow-x-auto mb-4">
            <code>
{`git config --global user.email email@exemplo.com
git config --global user.name SeuNomeUsuario`}
            </code>
          </pre>
        </section>

        {/* Passo 4 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">4 - Criar um repositório no GitHub</h2>
          <p className="mb-2 text-gray-300">
            Acesse github.com, faça login e clique em &apos;New repository&apos;. Dê um nome ao repositório e clique em &apos;Create repository&apos;.
          </p>
        </section>

        {/* Passo 5 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">5 - Inicializar o Git no projeto</h2>
          <p className="mb-2 text-gray-300">
            Na pasta do projeto do Visual Studio, abra o terminal e digite o comando abaixo:
          </p>
          <pre className="bg-black p-4 rounded-lg overflow-x-auto">
            <code>git init</code>
          </pre>
          <p className="text-gray-400 text-sm">*Inicializa o Git dentro da pasta do projeto</p>
        </section>

        {/* Passo 6 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">6 - Verificar repositório conectado</h2>
          <p className="mb-2 text-gray-300">
            Para verificar se há algum repositório remoto conectado ao projeto:
          </p>
          <pre className="bg-black p-4 rounded-lg overflow-x-auto">
            <code>git remote -v</code>
          </pre>
        </section>

        {/* Passo 7 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">7 - Conectar ao repositório criado</h2>
          <p className="mb-2 text-gray-300">
            Conecte seu projeto local ao repositório do GitHub:
          </p>
          <pre className="bg-black p-4 rounded-lg overflow-x-auto">
            <code>git remote add origin &quot;https://github.com/usuario/repositorio&quot;</code>
          </pre>
          <p className="text-gray-400 text-sm">*Substitua &apos;usuario&apos; pelo seu nome de usuário e &apos;repositorio&apos; pelo nome do seu repositório</p>
        </section>

        {/* Passo 8 */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">8 - Remover repositório (se necessário)</h2>
          <p className="mb-2 text-gray-300">
            Caso precise remover um repositório conectado para adicionar outro:
          </p>
          <pre className="bg-black p-4 rounded-lg overflow-x-auto">
            <code>git remote remove origin</code>
          </pre>
          <p className="text-gray-400 text-sm">*Após remover, conecte no novo repositório usando o comando do passo 7</p>
        </section>

        {/* Dica extra */}
        <section className="mt-10 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <h3 className="text-xl font-semibold mb-2 text-yellow-400">
            💡 Dica
          </h3>
          <p className="text-gray-300">
            Você pode verificar suas configurações atuais com:
          </p>

          <pre className="bg-black p-4 rounded-lg overflow-x-auto mt-2">
            <code>git config --list</code>
          </pre>
        </section>
      </div>
    </main>
  );
}