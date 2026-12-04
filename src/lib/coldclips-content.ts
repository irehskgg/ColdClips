import gsTradesImage from "@/assets/gs-trades.jpg";
import jackAndrewsImage from "@/assets/jack-andrews.jpg";
import rileyImage from "@/assets/riley.jpg";
import karterImage from "@/assets/karter.jpg";
import tursonzImage from "@/assets/tursonz.jpg";
import aidenImage from "@/assets/aiden.jpg";

export const BOOKING_URL = "https://cal.com/coldclips/discovery-call";

export const MUX_PLAYBACK_ID = "h7hxLVAFcpufNU5X008xcsrIsfneEMsnWrPzcxJbbrp8";
export const MUX_HLS_URL = `https://stream.mux.com/${MUX_PLAYBACK_ID}.m3u8`;
export const MUX_POSTER_URL = `https://image.mux.com/${MUX_PLAYBACK_ID}/thumbnail.jpg?time=1`;

export const CLIENT_PROFILES = [
  { name: "GS Trades", image: gsTradesImage },
  { name: "Jack Andrews", image: jackAndrewsImage },
  { name: "Riley Schwartz", image: rileyImage },
  { name: "Karter", image: karterImage },
  { name: "Tursonz", image: tursonzImage },
  { name: "Aiden Yoo", image: aidenImage },
] as const;
