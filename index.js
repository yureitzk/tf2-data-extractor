// @ts-check
/// <reference path="types.js" />

const fs = require('fs').promises;
const VDF = require('vdf-parser');

// from tf/scripts/items/items_game.txt
const itemsFile = 'items.txt';
const outputFile = 'tf2_items.txt';
const headerString =
	';id, inventory, quality, rarity, level, def_index, {attrs}\n';

/**
 * @param {number} id
 * @param {ItemsGame} items
 * @param {number} [inventory=0]
 * @returns {ItemObject|undefined}
 */
function getItemInfo(id, items, inventory = 0) {
	const item = items.items[id];

	if (item?.name) {
		const itemObj = {
			name: item.name,
			id: 0,
			inventory,
			rarity: 1,
			level: item?.min_ilevel || 5,
			quality: getItemQualityValue(item?.item_quality || 'unique', items),
			def_index: id,
		};

		return itemObj;
	}
}

/**
 * @param {string} itemQuality
 * @param {ItemsGame} items
 * @returns {number}
 */
function getItemQualityValue(itemQuality, items) {
	const qualityValue = items.qualities[itemQuality].value;

	return qualityValue;
}

/**
 * @param {ItemObject} itemObj
 * @returns {string}
 */
function getItemString(itemObj) {
	const itemString = `
; ${itemObj.name}
${itemObj.id} ${itemObj.inventory} ${itemObj.quality} ${itemObj.rarity} ${itemObj.level} ${itemObj.def_index}
`;

	return itemString;
}

/**
 * @param {string} content
 * @param {string} filename
 */
async function writeToFile(content, filename) {
	try {
		await fs.writeFile(filename, content);
	} catch (err) {
		throw new Error(`Error writing to file: ${err}`);
	}
}

/**
 * @param {number} start
 * @param {number} end
 * @returns {number[]}
 */
function generateRange(start, end) {
	return Array.from({ length: end - start + 1 }, (_, i) => i + start);
}

/**
 * @param {Record<string, unknown>} data
 * @returns {number}
 */
function getMaxJsonKey(data) {
	const maxKey = Math.max(
		...Object.keys(data)
			.map((key) => Number(key))
			.filter((key) => !Number.isNaN(key)),
	);

	return maxKey;
}

/**
 * @param {string} content
 * @param {string} filename
 * @returns {Promise<void>}
 */
async function appendToFile(content, filename) {
	try {
		await fs.appendFile(filename, content);
	} catch (err) {
		throw new Error(`Error writing to file: ${err}`);
	}
}

/**
 * @param {string} filename
 * @returns {Promise<string>}
 */
async function readFile(filename) {
	try {
		const data = await fs.readFile(filename, 'utf8');
		return data;
	} catch (err) {
		throw new Error(`Error reading the file: ${err}`);
	}
}

/**
 * @param {string} file
 * @returns {Promise<ParsedVDF>}
 */
async function parseVDFFromFile(file) {
	const text = await readFile(file);
	if (!text) {
		throw new Error('The file is empty or missing');
	}
	const parsedText = VDF.parse(text);
	return parsedText;
}

async function main() {
	await writeToFile(headerString, outputFile);

	const items = await parseVDFFromFile(itemsFile);
	const start = 35;
	const end = getMaxJsonKey(items.items_game.items);
	const ids = generateRange(start, end);

	let content = '';
	for (let i = 0; i < ids.length; i++) {
		const id = ids[i];
		const itemObj = getItemInfo(id, items.items_game, i + 1);
		if (itemObj) {
			content += getItemString(itemObj);
		}
	}
	await appendToFile(content, outputFile);
}

main().catch((err) => {
	console.error('Error:', err);
	process.exit(1);
});

