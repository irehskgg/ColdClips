import { describe, expect, it } from "vitest";

import {
  BOOKING_URL,
  CLIENT_PROFILES,
  MUX_HLS_URL,
  MUX_PLAYBACK_ID,
} from "@/lib/coldclips-content";

describe("ColdClips page requirements", () => {
  it("uses the supplied public Mux playback ID for HLS", () => {
    expect(MUX_PLAYBACK_ID).toBe("h7hxLVAFcpufNU5X008xcsrIsfneEMsnWrPzcxJbbrp8");
    expect(MUX_HLS_URL).toBe(
      "https://stream.mux.com/h7hxLVAFcpufNU5X008xcsrIsfneEMsnWrPzcxJbbrp8.m3u8",
    );
  });

  it("shows only the two requested client profiles", () => {
    expect(CLIENT_PROFILES.map((client) => client.name)).toEqual(["GS Trades", "Jack Andrews"]);
  });

  it("keeps client profiles free of revenue figures and performance fields", () => {
    expect(CLIENT_PROFILES.map((client) => Object.keys(client).sort())).toEqual([
      ["image", "name"],
      ["image", "name"],
    ]);
  });

  it("sends both booking buttons to the requested Cal.com page", () => {
    expect(BOOKING_URL).toBe("https://cal.com/coldclips/discovery-call");
  });
});