import { fileURLToPath } from 'node:url';

export const name = 'reconstruct-skill-location';

export function apply(ctx) {
  ctx.provide('reconstructSkills', {
    directory: fileURLToPath(new URL('../bundled-skills/', import.meta.url)),
  });
}
