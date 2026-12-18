import { defineConfig } from "vite-plus";

// lint と整形の設定。型検査は vp check に含めず、bun run typecheck（tsrs）で別に流す。
export default defineConfig({
	lint: {
		// tsrs と tsc を並べて流すため、vp check の中では型検査をしない。
		options: { typeAware: false, typeCheck: false },
		ignorePatterns: ["node_modules/", "dist/"],
		rules: { eqeqeq: ["error", "always", { null: "ignore" }] },
	},
	fmt: {
		printWidth: 80,
		// このリポジトリはタブで書いてある
		tabWidth: 2,
		useTabs: true,
		semi: true,
		singleQuote: false,
		trailingComma: "es5",
		bracketSpacing: true,
		arrowParens: "always",
		endOfLine: "lf",
		ignorePatterns: [
			"AGENTS.md",
			"CLAUDE.md",
			"README.md",
			"CONTRIBUTING.md",
			"CHANGELOG.md",
			"dist/**",
			"bun.lock",
		],
	},
});
