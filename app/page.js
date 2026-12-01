"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";

export default function Home() {
  const [contentCount, setContentCount] = useState(null);
  const [error, setError] = useState(false);
  const [viewport, setViewport] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateViewport = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    let active = true;

    fetch("/api/tabnews-count", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const { count } = await response.json();
        if (!Number.isFinite(count)) {
          throw new Error("Total inválido");
        }
        if (active) setContentCount(count);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      {viewport.width > 0 && (
        <Confetti
          width={viewport.width}
          height={viewport.height}
          numberOfPieces={400}
          recycle={false}
        />
      )}

      <section>
        <h1>Em construção</h1>
        <p>Estamos construindo o TabNews com IA no curso.dev</p>

        <p className="counter">
          {error ? (
            "Não foi possível carregar o total de conteúdos agora."
          ) : contentCount === null ? (
            "Carregando o total de conteúdos..."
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
