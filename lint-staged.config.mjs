const config = {
  "*.{js,jsx,mjs,cjs}": ["eslint --fix", "prettier --write"],
  "*.{json,css,md,mdx,yaml,yml,html}": "prettier --write",
};

export default config;
