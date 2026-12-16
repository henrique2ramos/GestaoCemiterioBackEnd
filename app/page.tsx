const endpoints = [
  { method: "POST", path: "/api/login", desc: "Autenticação de usuário" },
  { method: "GET/POST", path: "/api/quadras", desc: "Listar e cadastrar quadras" },
  { method: "GET/POST", path: "/api/lotes", desc: "Listar e cadastrar lotes" },
  { method: "GET/POST", path: "/api/falecidos", desc: "Listar e cadastrar falecidos" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-16">
        <header className="flex flex-col gap-4">
          <span className="inline-flex w-fit items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800">
            Serviço online
          </span>
          <div className="space-y-2">
            <p className="text-sm font-medium tracking-wide text-stone-500">
              Prefeitura Municipal
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-stone-950">
              Gestão de Cemitério
            </h1>
            <p className="max-w-2xl text-base leading-7 text-stone-600">
              API do sistema de memorial digital e gestão de quadras, lotes e
              registros. Este serviço fornece os dados para o painel
              administrativo e para a consulta pública.
            </p>
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-stone-500">Módulo</p>
            <p className="mt-2 text-lg font-medium text-stone-900">Quadras e lotes</p>
            <p className="mt-1 text-sm text-stone-600">
              Organização da estrutura do cemitério.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-stone-500">Módulo</p>
            <p className="mt-2 text-lg font-medium text-stone-900">Memoriais</p>
            <p className="mt-1 text-sm text-stone-600">
              Cadastro e consulta de registros.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-stone-500">Acesso</p>
            <p className="mt-2 text-lg font-medium text-stone-900">Painel administrativo</p>
            <p className="mt-1 text-sm text-stone-600">
              Autenticação para gestão interna.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white shadow-sm">
          <div className="border-b border-stone-200 px-5 py-4">
            <h2 className="text-base font-medium text-stone-900">Endpoints principais</h2>
          </div>
          <ul className="divide-y divide-stone-100">
            {endpoints.map((item) => (
              <li key={item.path} className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-stone-100 px-2 py-1 font-mono text-xs text-stone-700">
                    {item.method}
                  </span>
                  <span className="font-mono text-sm text-stone-900">{item.path}</span>
                </div>
                <span className="text-sm text-stone-500">{item.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        <footer className="text-sm text-stone-500">
          Backend em operação • Next.js
        </footer>
      </div>
    </main>
  );
}
