# Primo Interview Question

## Setup

Requires Node.js and npm. Install the project dependencies (TypeScript and Node.js type definitions):

```sh
npm ci
```

## Build and run

Compile the TypeScript source:

```sh
npm run build
```

Run the merge example:

```sh
node -e "const { merge } = require('./dist/index.js'); console.log(merge([1, 3, 5], [2, 4, 6], [9, 8, 7]));"
```

The first two collections sorted from min(0) to max (ascending), and the third sorted from max to min(0) (descending).

## Unit tests

Compile and run the unit tests:

```sh
npm test
```
