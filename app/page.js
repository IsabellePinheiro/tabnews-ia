import Confetti from "./confetti";

// Regenera a página no máximo a cada 60s (ISR) em vez de renderizar a cada acesso.
export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      {
        next: { revalidate: 60 },
        // Não deixa a página travada se a API do TabNews estiver lenta.
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main className="construction">
      <Confetti />
      <h1>🚧 Under Construction 🚧</h1>
      <p className="tagline">
        We&apos;re in this moment rebuilding TabNews, a place on internet for
        those who work with technology and needs to consume content with
        concrete value
      </p>
      <p className="total">
        {total !== null ? (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        ) : (
          "Não foi possível carregar o total de conteúdos publicados."
        )}
      </p>
      <a className="official-link" href={TABNEWS_URL}>
        Acesse o TabNews oficial →
      </a>
    </main>
  );
}
