import { describe, expect, it } from "vitest";
import { loadConfig } from "../src/config.js";

describe("loadConfig", () => {
  it("devuelve la configuración cuando DISCORD_TOKEN y GUILD_ID están presentes", () => {
    const config = loadConfig({
      DISCORD_TOKEN: "test-token",
      GUILD_ID: "123456789",
    });

    expect(config).toEqual({
      token: "test-token",
      guildId: "123456789",
    });
  });

  it("lanza un error si falta DISCORD_TOKEN", () => {
    expect(() => loadConfig({ GUILD_ID: "123456789" })).toThrow(
      "DISCORD_TOKEN",
    );
  });

  it("lanza un error si falta GUILD_ID", () => {
    expect(() => loadConfig({ DISCORD_TOKEN: "test-token" })).toThrow(
      "GUILD_ID",
    );
  });
});
