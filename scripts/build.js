#!/usr/bin/env bun

/**
 * Production build script with enhanced error handling and validation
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
  logStep("PREREQ", "Checking prerequisites...");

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

  logSuccess("Prerequisites check completed");
}

async function runTypeCheck() {
  logStep("TYPECHECK", "Running TypeScript type checking...");
  try {
    await runCommand("bun", ["run", "tsc", "--noEmit"]);
    logSuccess("TypeScript type checking passed");
  } catch (error) {
    logError("TypeScript type checking failed");
    throw error;
  }
}

async function runLinting() {
  logStep("LINT", "Running code linting...");
  try {
    await runCommand("bun", ["run", "biome", "lint", "."]);
    logSuccess("Code linting passed");
  } catch (error) {
    logError("Code linting failed");
    throw error;
  }
}

async function runBuild() {
  logStep("BUILD", "Building Next.js application...");
  try {
    await runCommand("bun", ["run", "next", "build"]);
    logSuccess("Next.js build completed successfully");
  } catch (error) {
    logError("Next.js build failed");
    throw error;
  }
}

async function validateBuild() {
  logStep("VALIDATE", "Validating build output...");

  const buildDir = ".next";
  if (!fs.existsSync(buildDir)) {
    throw new Error("Build directory not found");
  }

  // Check for essential build files
  const requiredFiles = [".next/BUILD_ID", ".next/static", ".next/server"];

  for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
      throw new Error(`Required build file missing: ${file}`);
    }
  }

  logSuccess("Build validation completed");
}

async function main() {
  const startTime = Date.now();

  try {
    log("🚀 Starting production build process...", colors.magenta);

    await checkPrerequisites();
    await runTypeCheck();
    await runLinting();
    await runBuild();
    await validateBuild();

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    log(`🎉 Build completed successfully in ${duration}s`, colors.green);
  } catch (error) {
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    logError(`Build failed after ${duration}s: ${error.message}`);
    process.exit(1);
  }
}

// Run the build process
main().catch((error) => {
  logError(`Unexpected error: ${error.message}`);
  process.exit(1);
});
