import { baseConfig } from "../eslint.base.mjs";

export default [
  ...baseConfig,
  {
    // `import/extensions` needs telling that `./structure` resolves to a .ts
    // file. The website gets this from `eslint-config-next`; the Studio has no
    // equivalent.
    settings: {
      "import/resolver": {
        node: {
          extensions: [".js", ".jsx", ".ts", ".tsx"],
        },
      },
    },
  },
  {
    ignores: ["node_modules", "dist", ".sanity", "schema.json"],
  },
];
