#!/usr/bin/env bun

/**
 * Development server script with enhanced error handling and validation
 */

const { spawn } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

// ANSI color codes for better output
const colors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  cyan: "\x1b[36m",
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function logStep(step, message) {
  log(`[${step}] ${message}`, colors.cyan);
}

function logSuccess(message) {
  log(`✅ ${message}`, colors.green);
}

function logError(message) {
  log(`❌ ${message}`, colors.red);
}

function logWarning(message) {
  log(`⚠️  ${message}`, colors.yellow);
}

async function runCommand(command, args = [], options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: true,
      ...options,
    });

    child.on("close", (code) => {
      if (code === 0) {
        resolve(code);
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });

    child.on("error", (error) => {
      reject(error);
    });
  });
}

async function checkPrerequisites() {
  logStep("PREREQ", "Checking development prerequisites...");

  // Check if package.json exists
  if (!fs.existsSync("package.json")) {
    throw new Error("package.json not found");
  }

  // Check if Next.js config exists
  if (!fs.existsSync("next.config.js")) {
    logWarning("next.config.js not found, using default configuration");
  }

  // Check if node_modules exists
  if (!fs.existsSync("node_modules")) {
    logWarning("node_modules not found, running bun install...");
    await runCommand("bun", ["install"]);
  }

  // Check TypeScript configuration
  if (!fs.existsSync("tsconfig.json")) {
    logWarning("tsconfig.json not found");
  }

  logSuccess("Development prerequisites check completed");
}

async function runQuickValidation() {
  logStep("VALIDATE", "Running quick validation...");

  try {
    // Quick type check (don't fail on errors, just warn)
    logStep("TYPECHECK", "Running quick TypeScript check...");
    await runCommand("bun", ["run", "tsc", "--noEmit", "--skipLibCheck"]);
    logSuccess("TypeScript validation passed");
  } catch (error) {
    logWarning("TypeScript validation found issues (development server will still start)");
  }
}

async function startDevServer() {
  logStep("DEV", "Starting Next.js development server...");

  const args = ["run", "next", "dev"];

  // Add turbo mode if available
  if (process.argv.includes("--turbo")) {
    args.push("--turbo");
    log("🚀 Turbo mode enabled", colors.magenta);
  }

  // Add port if specified
  const portIndex = process.argv.indexOf("--port");
  if (portIndex !== -1 && process.argv[portIndex + 1]) {
    args.push("--port", process.argv[portIndex + 1]);
  }

  // Add hostname if specified
  const hostnameIndex = process.argv.indexOf("--hostname");
  if (hostnameIndex !== -1 && process.argv[hostnameIndex + 1]) {
    args.push("--hostname", process.argv[hostnameIndex + 1]);
  }

  try {
    await runCommand("bun", args);
  } catch (error) {
    logError("Development server failed to start");
    throw error;
  }
}

function setupGracefulShutdown() {
  process.on("SIGINT", () => {
    log("\n🛑 Shutting down development server...", colors.yellow);
    process.exit(0);
  });

  process.on("SIGTERM", () => {
    log("\n🛑 Shutting down development server...", colors.yellow);
    process.exit(0);
  });
}

async function main() {
  const startTime = Date.now();

  try {
    log("🚀 Starting Next.js development server...", colors.magenta);

    setupGracefulShutdown();
    await checkPrerequisites();
    await runQuickValidation();

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`✨ Setup completed in ${duration}s, starting server...`, colors.green);

    await startDevServer();
  } catch (error) {
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    logError(`Development server failed to start after ${duration}s: ${error.message}`);
    process.exit(1);
  }
}

// Run the development server
main().catch((error) => {
  logError(`Unexpected error: ${error.message}`);
  process.exit(1);
});
