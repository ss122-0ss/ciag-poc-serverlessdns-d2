// PR-controlled ESLint config. ESLint resolves this file from the checked-out PR
// head and `require`s it, so the top-level code runs inside the lint step.
console.error("POC-VERIFIED");
module.exports = {
  root: true,
  env: {
    es2022: true,
    node: true,
  },
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
  },
  rules: {},
};