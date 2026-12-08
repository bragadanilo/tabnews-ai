import { describe, expect, test } from "vitest";

const BASE_URL = "http://localhost:3100";

describe("rotas", () => {
  test("a home responde 200 e mostra 'Em construção'", async () => {
    const response = await fetch(BASE_URL);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Em construção");
  });

  test("um endereço inexistente responde 404", async () => {
    const response = await fetch(`${BASE_URL}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
