import { baseConfig } from "../eslint.base.mjs";

export default [
  ...baseConfig,
  {
    // Lets imports leave off the .ts extension.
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
