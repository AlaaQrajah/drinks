const MAX_INGREDIENTS = 15;

/**
 * Extracts normalized { name, measure } pairs from a raw TheCocktailDB drink DTO.
 *
 * @param {Record<string, unknown>} dto
 * @returns {import('../../domain/entities/drink').DrinkIngredient[]}
 */
const extractIngredients = (dto) => {
  const ingredients = [];
  for (let i = 1; i <= MAX_INGREDIENTS; i += 1) {
    const name = dto[`strIngredient${i}`];
    const measure = dto[`strMeasure${i}`];
    if (typeof name === 'string' && name.trim()) {
      ingredients.push({
        name: name.trim(),
        measure:
          typeof measure === 'string' && measure.trim() ? measure.trim() : null,
      });
    }
  }
  return ingredients;
};

/**
 * Maps a full or summary TheCocktailDB drink DTO to a clean Domain Drink entity.
 *
 * @param {Record<string, any>} dto
 * @returns {import('../../domain/entities/drink').Drink}
 */
export const mapDrinkDto = (dto) => ({
  id: String(dto.idDrink),
  name: dto.strDrink || '',
  thumbnail: dto.strDrinkThumb || '',
  category: dto.strCategory || '',
  alcoholic: dto.strAlcoholic || '',
  glass: dto.strGlass || '',
  instructions: dto.strInstructions || '',
  ingredients: extractIngredients(dto),
});

/**
 * Maps a raw TheCocktailDB ingredient DTO to a Domain Ingredient entity.
 *
 * @param {{ strIngredient1: string }} dto
 * @returns {import('../../domain/entities/drink').Ingredient}
 */
export const mapIngredientDto = (dto) => {
  const name = dto.strIngredient1 || '';
  return {
    id: name.toLowerCase().replace(/\s+/g, '-'),
    name,
    thumbnail: `https://www.thecocktaildb.com/images/ingredients/${encodeURIComponent(
      name
    )}-Medium.png`,
  };
};

/**
 * Maps a list item DTO to a SelectOption.
 *
 * @param {Record<string, string>} dto
 * @param {string} field
 * @returns {import('../../domain/entities/drink').SelectOption}
 */
export const mapOptionDto = (dto, field) => ({
  value: dto[field] || '',
  label: dto[field] || '',
});
