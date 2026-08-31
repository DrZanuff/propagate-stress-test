import { config } from "./config.mjs";

export function buildLabel() {
  return `track:${config.track}`;
}
