# Team Fortress 2 Item Scheme Extractor

## Getting Started

1. ### Dependencies 

Ensure you have Node.js and npm installed.

```sh
npm i
```


2. ### Data Source 

You need a TF2 data file, `items.txt`, that's is located in `tf/scripts/items/items_game.txt`.


3. ### Running the parser

```sh
node index.js
```

If you want to edit an array of items to generate, simply edit `start` and `end` variables 

```js
const start = 35;
const end = getMaxJsonKey(items.items_game.items);
```
