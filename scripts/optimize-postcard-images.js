#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const root = path.resolve(__dirname, "..");
const dataPath = path.join(root, "JavaScript", "timeline-data.js");
const stampPattern = /(\bstamp:\s*")([^"]+)(")/g;
const data = fs.readFileSync(dataPath, "utf8");
const replacements = new Map();
const availableReplacements = new Map();
const thumbnailPrefix = "assets/images/postcards/thumbnails/";

for (const match of data.matchAll(stampPattern)) {
    const source = match[2];
    if (!source.startsWith("assets/images/") || source.split("/").includes("..")) {
        throw new Error(`Unexpected postcard image path: ${source}`);
    }
    if (source.startsWith(thumbnailPrefix)) {
        if (!fs.existsSync(path.resolve(root, source))) {
            console.warn(`Skipping missing postcard image: ${source}`);
        }
        continue;
    }

    replacements.set(
        source,
        `${thumbnailPrefix}${source.slice("assets/images/".length)}`
    );
}

for (const [source, destination] of replacements) {
    const sourcePath = path.resolve(root, source);
    if (!sourcePath.startsWith(`${root}${path.sep}`)) {
        throw new Error(`Postcard image path is outside the site: ${source}`);
    }
    if (!fs.existsSync(sourcePath)) {
        console.warn(`Skipping missing postcard image: ${source}`);
        continue;
    }
    availableReplacements.set(source, destination);
}

let converted = 0;
for (const [source, destination] of availableReplacements) {
    const sourcePath = path.resolve(root, source);
    const destinationPath = path.resolve(root, destination);
    fs.mkdirSync(path.dirname(destinationPath), { recursive: true });

    const result = spawnSync("sips", [
        "-Z", "400",
        "-s", "format", "jpeg",
        "-s", "formatOptions", "75",
        sourcePath,
        "--out", destinationPath,
    ], { stdio: "inherit" });

    if (result.error) throw result.error;
    if (result.status !== 0) {
        throw new Error(`Could not optimize ${source}`);
    }
    converted++;
}

const updatedData = data.replace(stampPattern, (match, prefix, source, suffix) => {
    const destination = availableReplacements.get(source);
    return destination ? `${prefix}${destination}${suffix}` : match;
});

if (updatedData !== data) {
    fs.writeFileSync(dataPath, updatedData);
}

console.log(`Optimized ${converted} postcard image(s).`);
