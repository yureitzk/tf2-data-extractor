const fs = require('fs').promises;
const VDF = require('vdf-parser');

// from tf/scripts/items/items_game.txt
const itemsFile = 'items.txt';
const outputFile = 'tf2_items.txt';
const headerString =
	';id, inventory, quality, rarity, level, def_index, {attrs}\n';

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

function getItemQualityValue(itemQuality, items) {
	const qualityValue = items.qualities[itemQuality].value;

	return qualityValue;
}

function getItemString(itemObj) {
	const itemString = `
; ${itemObj.name}
${itemObj.id} ${itemObj.inventory} ${itemObj.quality} ${itemObj.rarity} ${itemObj.level} ${itemObj.def_index}
`;

	return itemString;
}

async function writeToFile(content, filename) {
	await fs.writeFile(filename, content, (err) => {
		if (err) {
			console.error('Error writing to file:', err);
			return;
		}
		console.log('File has been written successfully!');
	});
}

function generateRange(start, end) {
	return Array.from({ length: end - start + 1 }, (_, i) => i + start);
}

function getMaxJsonKey(data) {
	const maxKey = Math.max(
		...Object.keys(data)
			.filter((key) => !isNaN(key))
			.map((key) => parseInt(key, 10)),
	);

	return maxKey;
}

async function appendToFile(content, filename) {
	await fs.appendFile(filename, content, (err) => {
		if (err) {
			console.error('Error writing to file:', err);
			return;
		}
	});
}

async function readFile(filename) {
	try {
		const data = await fs.readFile(filename, 'utf8');
		return data;
	} catch (err) {
		console.error('Error reading the file:', err);
	}
}

async function parseVDFFromFile(file) {
	const text = await readFile(file);
	const parsedText = VDF.parse(text);

	return parsedText;
}

async function main() {
	await writeToFile(headerString, outputFile);

	const items = await parseVDFFromFile(itemsFile);
	const start = 35;
	const end = getMaxJsonKey(items.items_game.items);
	const ids = generateRange(start, end);

	for (let i = 0; i < ids.length; i++) {
		const id = ids[i];
		const itemObj = getItemInfo(id, items.items_game, i + 1);
		if (itemObj) {
			const itemString = getItemString(itemObj);

			await appendToFile(itemString, outputFile);
		}
	}
}

main();