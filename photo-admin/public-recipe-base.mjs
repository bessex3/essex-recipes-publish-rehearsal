export const legacyRecipeBase = 'https://bessex3.github.io/essex-recipes-publish-rehearsal/';
export function publicRecipeBase(value = '') {
  if (value === '' || value === legacyRecipeBase) return value;
  throw new Error('Unexpected rehearsal recipe base.');
}
