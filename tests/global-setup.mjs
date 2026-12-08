import { spawn, spawnSync } from "node:child_process";

const PORT = 3100;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const NEXT_BIN = "node_modules/next/dist/bin/next";

function build() {
  const result = spawnSync(process.execPath, [NEXT_BIN, "build"], {
    stdio: "inherit",
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
  });

  if (result.status !== 0) {
    throw new Error(`next build falhou com código ${result.status}`);
  }
}

function startServer() {
  const server = spawn(
    process.execPath,
    [NEXT_BIN, "start", "-p", String(PORT), "-H", "127.0.0.1"],
    {
      stdio: "inherit",
      detached: true,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    },
  );

  return server;
}

async function waitForServer(server) {
  const deadline = Date.now() + 120_000;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `next start encerrou antes de responder (código ${server.exitCode})`,
      );
    }

    try {
      await fetch(BASE_URL);
      console.log(`Servidor pronto em ${BASE_URL}`);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 300));
    }
  }

  throw new Error(`Servidor não respondeu em ${BASE_URL} a tempo`);
}

function stopServer(server) {
  return new Promise((resolve) => {
    if (server.exitCode !== null) return resolve();

    server.once("exit", () => resolve());
    process.kill(-server.pid, "SIGTERM");

    setTimeout(() => {
      try {
        process.kill(-server.pid, "SIGKILL");
      } catch {
        // grupo já encerrado
      }
      resolve();
    }, 10_000).unref();
  });
}

export default async function globalSetup() {
  build();

  const server = startServer();
  await waitForServer(server);

  return async function teardown() {
    await stopServer(server);
    console.log("Servidor encerrado");
  };
}
