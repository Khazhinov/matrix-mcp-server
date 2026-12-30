# Fork maintenance

[Русский](CHANGELOG.ru.md)

## 2026-12-30

- Use Node.js 24 and npm ci with the committed lockfile, including in Docker. Matrix JS SDK 45.4.0, Node crypto 0.8.0, WASM 19.3.1 and MCP SDK 1.32.3 are locked together.
- The native package downloads a platform binary during installation. With lifecycle scripts disabled, supply the matching release binary and check its SHA-256 before running tests.
- Run `npm run lint` and `npm test`. The latter compiles TypeScript and runs offline tests for pagination and encrypted messages without a session. Test real account sync separately before deployment.
