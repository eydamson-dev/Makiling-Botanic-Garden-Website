#!/usr/bin/env node
/*
 * Deploy the website through Coolify and wait for the result.
 *
 * Coolify builds the configured branch from the remote repository, so this
 * only *triggers* a deployment — it does not commit or push. It refuses to run
 * when the local branch has unpushed commits, so you never ship stale code.
 *
 *   npm run deploy
 *   npm run deploy -- --dry-run   # checks only, no deployment
 *
 * Environment:
 *   COOLIFY_APP_UUID    Coolify application UUID (defaults to production)
 *   COOLIFY_TIMEOUT_S   Max seconds to wait (default 1200)
 */
import { spawnSync } from "node:child_process";

const APP_UUID =
  process.env.COOLIFY_APP_UUID ?? "h8nc00illlc0twufjfgve7cn";
const TIMEOUT_S = Number(process.env.COOLIFY_TIMEOUT_S ?? 1200);
const POLL_MS = 5000;
const DONE = new Set(["finished", "failed", "cancelled"]);
const DRY_RUN = process.argv.includes("--dry-run");

const log = (...a) => console.log(...a);
const warn = (...a) => console.warn(...a);
const die = (msg) => {
  console.error(`deploy: ${msg}`);
  process.exit(1);
};

function exec(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: "utf8" });
  if (r.error) return { missing: true, error: r.error, status: null, stdout: "", stderr: "" };
  return {
    status: r.status,
    stdout: (r.stdout ?? "").trim(),
    stderr: (r.stderr ?? "").trim(),
  };
}

function coolify(args) {
  const r = exec("coolify", args);
  if (r.missing) die("`coolify` CLI not found on PATH. Install and authenticate it first.");
  return r;
}

function listDeployments() {
  const r = coolify(["app", "deployments", "list", APP_UUID, "--format", "json"]);
  if (r.status !== 0) die(`could not list deployments:\n${r.stderr || r.stdout}`);
  try {
    return JSON.parse(r.stdout);
  } catch {
    die(`unexpected CLI output (expected JSON):\n${r.stdout.slice(0, 300)}`);
  }
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

async function main() {
  if (coolify(["version"]).status !== 0) {
    die("`coolify version` failed; check your CLI context and authentication.");
  }

  const branch = exec("git", ["rev-parse", "--abbrev-ref", "HEAD"]).stdout || "(unknown)";
  const ahead = Number(exec("git", ["rev-list", "--count", "origin/main..HEAD"]).stdout || "0");
  if (ahead > 0) {
    die(`you have ${ahead} unpushed commit(s) on '${branch}'. Run \`git push origin main\` first.`);
  }
  if (exec("git", ["status", "--porcelain"]).stdout) {
    warn("warning: working tree has uncommitted changes; they will NOT be deployed.");
  }

  const commit = exec("git", ["rev-parse", "--short", "origin/main"]).stdout || "?";
  log(`Target: app ${APP_UUID} @ origin/main (${commit})`);

  if (DRY_RUN) {
    log("Dry run: preflight passed, not triggering a deployment.");
    return;
  }

  const before = new Set(listDeployments().map((d) => d.deployment_uuid));

  const trigger = coolify(["deploy", "uuid", APP_UUID]);
  if (trigger.status !== 0) {
    die(`failed to trigger deployment:\n${trigger.stderr || trigger.stdout}`);
  }

  const deadline = Date.now() + TIMEOUT_S * 1000;

  // Wait for the new deployment to register, then track it to completion.
  let dep = null;
  let last = "";
  while (Date.now() < deadline) {
    const list = listDeployments();
    if (!dep) {
      dep = list.find((d) => !before.has(d.deployment_uuid));
      if (dep) log(`Deployment ${dep.deployment_uuid} started.`);
    } else {
      const d = list.find((x) => x.deployment_uuid === dep.deployment_uuid);
      if (d && d.status !== last) {
        log(`  status: ${d.status}`);
        last = d.status;
      }
      if (d && DONE.has(d.status)) {
        if (d.status !== "finished") {
          const logs = coolify(["app", "deployments", "logs", APP_UUID]);
          if (logs.stdout) log(`\n${logs.stdout.split("\n").slice(-25).join("\n")}`);
        }
        if (d.status === "finished") {
          log(`\nDeployed ${d.commit.slice(0, 7)} (${d.deployment_uuid}).`);
          return;
        }
        die(`deployment ${d.status}.`);
      }
    }
    await sleep(POLL_MS);
  }
  die("timed out waiting for the deployment.");
}

main().catch((e) => die(e?.message ?? String(e)));
