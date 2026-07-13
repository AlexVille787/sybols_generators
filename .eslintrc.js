module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: ["airbnb-base"],
  overrides: [
    {
      files: ["**/*/*.test.js"],
      plugins: ["jest"],
      extends: ["plugin:jest/recommended"],
      rules: { "jest/prefer-expect-assertions": "off" },
    },
  ],
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {
    "import/prefer-default-export": "off",
    "linebreak-style": "off",
    quotes: ["error", "double"],
    "max-classes-per-file": "off",
    "no-underscore-dangle": "off",
    "no-plusplus": "off",
  },
};
