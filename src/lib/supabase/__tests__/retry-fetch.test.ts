import { expect, it, vi } from "vitest";
import { retryFutureJwt } from "../retry-fetch";

const refused = () => new Response(JSON.stringify({ code: "PGRST303", message: "JWT issued at future" }), { status: 401 });
const ok = () => new Response("[]", { status: 200 });
const noWait = async () => {};

it("tries again when the database says the key is from the future", async () => {
  const inner = vi.fn().mockResolvedValueOnce(refused()).mockResolvedValueOnce(ok());
  expect((await retryFutureJwt(inner, noWait)("https://db/x", { method: "POST", body: "{}" })).status).toBe(200);
  expect(inner).toHaveBeenCalledTimes(2);
  expect(inner.mock.calls[1]).toEqual(inner.mock.calls[0]);
});
it("gives up after three tries and returns the readable error", async () => {
  const inner = vi.fn().mockImplementation(async () => refused());
  const res = await retryFutureJwt(inner, noWait)("https://db/x");
  expect(inner).toHaveBeenCalledTimes(3);
  expect(await res.text()).toContain("issued at future");
});
it.each([
  [401, "JWT expired"],
  [500, "JWT issued at future"],
  [409, "duplicate key"],
])("does not repeat a %i: %s", async (status, message) => {
  const inner = vi.fn().mockImplementation(async () => new Response(message, { status }));
  await retryFutureJwt(inner, noWait)("https://db/x", { method: "POST" });
  expect(inner).toHaveBeenCalledTimes(1);
});
it("does not repeat a request whose body can only be read once", async () => {
  const inner = vi.fn().mockImplementation(async () => refused());
  await retryFutureJwt(inner, noWait)("https://db/x", { method: "POST", body: new ReadableStream() });
  expect(inner).toHaveBeenCalledTimes(1);
});
