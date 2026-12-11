export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <title>Essa página não carregou | AWP Systems</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #050d1f; color: #fff; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #cbd5e1; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 9999px; font: inherit; font-weight: 700; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: linear-gradient(to right, #0ea5e9, #22d3ee); color: #050d1f; }
      .secondary { background: transparent; color: #fff; border-color: rgba(255,255,255,0.3); }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>Essa página não carregou</h1>
      <p>Algo deu errado do nosso lado. Tente de novo ou volte para a página principal.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Tentar de novo</button>
        <a class="secondary" href="/">Página principal</a>
      </div>
    </div>
  </body>
</html>`;
}
