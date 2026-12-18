import { describe, expect, it } from "vitest";
import { loadConfig } from "../config.js";

describe("loadConfig", () => {
  it("devuelve la configuración cuando DISCORD_TOKEN y GUILD_ID están presentes", () => {
    const config = loadConfig({
      DISCORD_TOKEN: "test-token",
      GUILD_ID: "123456789",
      BOT_PREFIX: "+",
      VERIFIED_ROLE_ID: "987654321",
      TICKET_STAFF_ROLE_ID: "555555555",
    });

    expect(config).toEqual({
      token: "test-token",
      guildId: "123456789",
      verifiedRoleId: "987654321",
      ticketStaffRoleId: "555555555",
    });
  });

  it("lanza un error si falta DISCORD_TOKEN", () => {
    expect(() => loadConfig({ GUILD_ID: "123456789", BOT_PREFIX: "+", VERIFIED_ROLE_ID: "987654321", TICKET_STAFF_ROLE_ID: "555555555" })).toThrow("DISCORD_TOKEN");
  });

  it("lanza un error si falta GUILD_ID", () => {
    expect(() => loadConfig({ DISCORD_TOKEN: "test-token", BOT_PREFIX: "+", VERIFIED_ROLE_ID: "987654321", TICKET_STAFF_ROLE_ID: "555555555" })).toThrow("GUILD_ID");
  });

  it("lanza un error si falta BOT_PREFIX", () => {
    expect(() => loadConfig({ DISCORD_TOKEN: "test-token", BOT_PREFIX: "+", VERIFIED_ROLE_ID: "987654321", TICKET_STAFF_ROLE_ID: "555555555" })).toThrow("GUILD_ID");
  });

  it("lanza un error si falta VERIFIED_ROLE_ID", () => {
    expect(() =>
      loadConfig({ DISCORD_TOKEN: "test-token", GUILD_ID: "123456789", BOT_PREFIX: "+", TICKET_STAFF_ROLE_ID: "555555555" }),
    ).toThrow("VERIFIED_ROLE_ID");
  });

  it("lanza un error si falta TICKET_STAFF_ROLE_ID", () => {
    expect(() =>
      loadConfig({ DISCORD_TOKEN: "test-token", GUILD_ID: "123456789", BOT_PREFIX: "+", VERIFIED_ROLE_ID: "987654321" }),
    ).toThrow("TICKET_STAFF_ROLE_ID");
  });
});