import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/assets/error-messages";

describe("Hello to Bob", () => {
  it("returns 'Hello , Bob!' when sayHello is called with 'Bob'", () => {
    const result = sayHello("Bob");
    expect(result).toBe("Hello BOB");
  });
  it("throws an error if I don't pass a string", () => {
    // @ts-expect-error: a number is passed on purpose
    expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed a boolean", () => {
    // @ts-expect-error: a boolean is passed on purpose
    expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed null", () => {
    // @ts-expect-error: null is passed on purpose
    expect(() => sayHello(null)).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed no argument", () => {
    // @ts-expect-error: the argument is omitted on purpose
    expect(() => sayHello()).toThrow(ERROR_MESSAGES.stringError);
  });

  it("throws when passed an object", () => {
    // @ts-expect-error: an object is passed on purpose
    expect(() => sayHello({ name: "Bob" })).toThrow(ERROR_MESSAGES.stringError);
  });
});
