/**
 * @typedef {Object} DrinkIngredient
 * @property {string} name
 * @property {string|null} measure
 */

/**
 * @typedef {Object} Drink
 * @property {string} id
 * @property {string} name
 * @property {string} thumbnail
 * @property {string} category
 * @property {string} alcoholic
 * @property {string} glass
 * @property {string} instructions
 * @property {DrinkIngredient[]} ingredients
 */

/**
 * @typedef {Object} Ingredient
 * @property {string} id
 * @property {string} name
 * @property {string} thumbnail
 */

/**
 * @typedef {Object} SelectOption
 * @property {string} value
 * @property {string} label
 */

export const DRINK_CATEGORY_TYPES = Object.freeze({
  POPULAR: 'popular',
  LATEST: 'latest',
  NON_ALCOHOLIC: 'non-alcoholic',
  RANDOM: 'random',
});
