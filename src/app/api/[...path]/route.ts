import { handle } from "@/server/api";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const route = async (
  request: Request,
  context: { params: Promise<{ path: string[] }> },
) => {
  const response = await handle(request, (await context.params).path);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
};
export { route as GET, route as POST, route as PATCH };
