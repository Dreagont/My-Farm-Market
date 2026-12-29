import { balance } from './catalog';
import { workForDuration } from '../core/time';
const recipe = balance.recipes.find((r) => r.machine === 'juicer')!;
export const juice = Object.freeze({
  recipe: recipe.id,
  apples: BigInt(recipe.inputs.apple!),
  output: 1n,
  requiredQ: workForDuration(recipe.cycleSeconds * 1000),
});
