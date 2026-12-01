import dynamic from "next/dynamic";

const CelebrationConfetti = dynamic(() => import("./components/confetti"));

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getContentCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=10",
      { next: { revalidate: 60 } },
    );
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return response.ok && Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const contentCount = await getContentCount();

  return (
    <main>
      <CelebrationConfetti />

      <section>
        <h1>Em construção</h1>
        <p>Estamos construindo o TabNews com IA no curso.dev</p>

        <p className="counter">
          {contentCount === null ? (
            "Não foi possível carregar o total de conteúdos agora."
          ) : (
            <>
              Total de conteúdos publicados no TabNews:{" "}
              <strong>{contentCount.toLocaleString("pt-BR")}</strong>
            </>
          )}
        </p>

        <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
          Conheça o TabNews oficial
        </a>
      </section>
    </main>
  );
}
