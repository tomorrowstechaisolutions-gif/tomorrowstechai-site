import { expect, it, vi } from "vitest";
import { domainTakesMail } from "../domain";

const fail = (code: string) => vi.fn().mockRejectedValue(Object.assign(new Error(code), { code }));
const mx = (exchange: string) => vi.fn().mockResolvedValue([{ exchange, priority: 10 }]);
const a = (ip: string) => vi.fn().mockResolvedValue([ip]);

it("accepts a domain with a mail server", async () => expect(await domainTakesMail("p@example.com", { mx: mx("mail.example.com"), a: fail("ENOTFOUND") })).toBe(true));
it("refuses a domain that does not exist", async () => expect(await domainTakesMail("p@nope.example", { mx: fail("ENOTFOUND"), a: fail("ENOTFOUND") })).toBe(false));
it("refuses a domain that says it takes no mail", async () => expect(await domainTakesMail("p@example.com", { mx: mx(""), a: a("192.0.2.1") })).toBe(false));
it("accepts a domain with no mail record but a host", async () => expect(await domainTakesMail("p@example.com", { mx: fail("ENODATA"), a: a("192.0.2.1") })).toBe(true));
it.each(["ETIMEOUT", "ESERVFAIL", "ECONNREFUSED"])("never blocks a person over our own lookup failing: %s", async (code) =>
  expect(await domainTakesMail("p@example.com", { mx: fail(code), a: fail(code) })).toBe(true));
it("gives up waiting and accepts", async () =>
  expect(await domainTakesMail("p@example.com", { mx: () => new Promise(() => {}), a: fail("ENOTFOUND") }, 20)).toBe(true));
it("does not look up reserved local names", async () => expect(await domainTakesMail("p@localhost", { mx: mx("x"), a: a("1") })).toBe(false));
