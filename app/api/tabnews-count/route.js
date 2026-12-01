export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=10",
      { cache: "no-store" },
    );

    const total = Number(response.headers.get("x-pagination-total-rows"));

    if (!response.ok || !Number.isFinite(total)) {
      return Response.json(
        { message: "Total não informado pela API do TabNews" },
        { status: 502 },
      );
    }

    return Response.json({ count: total });
  } catch {
    return Response.json(
      { message: "Falha ao consultar a API do TabNews" },
      { status: 502 },
    );
  }
}
