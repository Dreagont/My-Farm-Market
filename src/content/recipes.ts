import { balance } from './catalog';
import { workForDuration } from '../core/time';
const recipe = balance.recipes.find((r) => r.machine === 'juicer')!;
export const juice = Object.freeze({
  recipe: recipe.id,
  apples: BigInt(recipe.inputs.apple!),
  output: 1n,
  requiredQ: workForDuration(recipe.cycleSeconds * 1000),
});

// Each P07 recipe has a single physical input and one output per whole batch.
export const recipes = balance.recipes.slice(0, 3).map((row) => {
  const [input, amount] = Object.entries(row.inputs)[0]!;
  return { ...row, input, amount: BigInt(amount), requiredQ: workForDuration(row.cycleSeconds * 1000) };
});
export const recipeFor = (kind: string) => recipes.find((r) => r.machine === kind);
