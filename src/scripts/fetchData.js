// Pulls the resume data, icons, project screenshots and CV from the single
// source of truth: https://github.com/s-rb/s-rb
//
// Only raw.githubusercontent.com is used, so there is no API rate limit and
// no token is needed. Every download overwrites the local copy, which keeps
// the site in sync with the source repository. Missing files are reported but
// never break the build: the app falls back to the committed data in src/data.
//
// NOTE: keep the canonical copy of this file in s-rb/s-rb/scripts so both
// sites download the same layout.
const fetch = require("node-fetch");
const fs = require("fs");
const path = require("path");
const yaml = require("js-yaml");

const SOURCE_REPO = "s-rb/s-rb";
const SOURCE_BRANCH = "main";
const RAW_BASE = `https://raw.githubusercontent.com/${SOURCE_REPO}/${SOURCE_BRANCH}`;

const DATA_DIR = path.resolve(__dirname, "../data");
const PUBLIC_DIR = path.resolve(__dirname, "../../public");

const DATA_FILES = [
    {remote: "_data/cv_data.yml", output: "fetchedWorkExperience.json"},
    {remote: "_data/projects.yml", output: "fetchedProjects.json"},
    {remote: "_data/tech-stack.yml", output: "fetchedTechStack.json"},
    {remote: "_data/rus/cv_data.yml", output: "fetchedWorkExperience.ru.json"},
    {remote: "_data/rus/projects.yml", output: "fetchedProjects.ru.json"},
];

const ICONS_DIR = path.join(PUBLIC_DIR, "assets/images/icons");
const PROJECTS_DIR = path.join(PUBLIC_DIR, "assets/images/projects");
const CV_OUTPUT = path.join(PUBLIC_DIR, "cv/Roman_Surkov_CV.pdf");
const CV_REMOTE = "cv/Roman_Surkov_CV.pdf";

const DOWNLOAD_CONCURRENCY = 6;

const rawUrl = (remotePath) => `${RAW_BASE}/${remotePath}`;

const ensureDir = (dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, {recursive: true});
};

async function fetchText(remotePath) {
    const response = await fetch(rawUrl(remotePath));
    if (!response.ok) throw new Error(`${remotePath}: HTTP ${response.status}`);
    return response.text();
}

async function fetchBuffer(remotePath) {
    const response = await fetch(rawUrl(remotePath));
    if (!response.ok) throw new Error(`${remotePath}: HTTP ${response.status}`);
    return response.buffer();
}

async function syncDataFile({remote, output}) {
    try {
        const text = await fetchText(remote);
        const parsed = yaml.load(text);
        if (!parsed) throw new Error(`empty file`);
        fs.writeFileSync(path.join(DATA_DIR, output), JSON.stringify(parsed, null, 2) + "\n");
        console.log(`${output} <- ${remote}`);
        return parsed;
    } catch (error) {
        console.warn(`Skipped ${remote}: ${error.message}`);
        return null;
    }
}

// Downloads only the assets that are referenced by the data files, so a new
// entry in YAML is enough to publish it. Existing files are refreshed, which
// keeps a deleted or replaced asset in sync too.
async function syncAssets(fileNames, subDir, remoteDir) {
    const targets = [...new Set(fileNames.filter(Boolean))];
    if (targets.length === 0) return;

    ensureDir(subDir);
    let index = 0;

    const worker = async () => {
        while (index < targets.length) {
            const name = targets[index++];
            try {
                const buffer = await fetchBuffer(`${remoteDir}/${name}`);
                fs.writeFileSync(path.join(subDir, name), buffer);
                console.log(`${name} <- ${remoteDir}`);
            } catch (error) {
                console.warn(`Skipped asset ${name}: ${error.message}`);
            }
        }
    };

    await Promise.all(Array.from({length: DOWNLOAD_CONCURRENCY}, worker));
}

async function syncCv() {
    try {
        ensureDir(path.dirname(CV_OUTPUT));
        const buffer = await fetchBuffer(CV_REMOTE);
        fs.writeFileSync(CV_OUTPUT, buffer);
        console.log(`${path.basename(CV_OUTPUT)} <- ${CV_REMOTE}`);
    } catch (error) {
        console.warn(`Skipped CV: ${error.message}`);
    }
}

async function main() {
    ensureDir(DATA_DIR);

    const cvData = await syncDataFile(DATA_FILES[0]);
    const projects = await syncDataFile(DATA_FILES[1]);
    const techStack = await syncDataFile(DATA_FILES[2]);

    // Russian data is stored next to the English one and is not used by the
    // UI yet, but it is synced so both variants stay in one place.
    await syncDataFile(DATA_FILES[3]);
    await syncDataFile(DATA_FILES[4]);

    // Screenshots are prepared in the source repository as WebP, so the site
    // stores the smaller file and never converts images at build time.
    const projectImages = (projects || []).flatMap((p) => {
        const name = p.image && path.basename(p.image);
        return name ? [name, name.replace(/\.png$/, ".webp")] : [];
    });
    await syncAssets(projectImages, PROJECTS_DIR, "assets/images/projects");

    const stack = techStack || {};
    const iconFiles = [...(stack.primary || []), ...(stack.secondary || []), ...(stack.hobby || [])]
        .map((item) => item.icon);
    await syncAssets(iconFiles, ICONS_DIR, "assets/images/icons");

    await syncCv();

    if (!cvData) {
        console.warn("Resume data was not downloaded, the site keeps the committed copy.");
    }
}

main().catch((error) => {
    console.error("Data sync failed:", error);
    process.exitCode = 1;
});
