/**
 * @typedef {Object} ItemObject
 * @property {string} name
 * @property {number} id
 * @property {number} inventory
 * @property {number} rarity
 * @property {number} level
 * @property {number} quality
 * @property {string|number} def_index
 */

/**
 * @typedef {Object} RawItem
 * @property {string} name
 * @property {number} [min_ilevel]
 * @property {string} [item_quality]
 */

/**
 * @typedef {Object} ItemQuality
 * @property {number} value
 */

/**
 * @typedef {Object} ItemsGame
 * @property {Record<number, RawItem>} items
 * @property {Record<string, ItemQuality>} qualities
 */

/**
 * @typedef {Object} ParsedVDF
 * @property {ItemsGame} items_game
 */
