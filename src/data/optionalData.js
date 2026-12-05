// Files in this folder that scripts/fetchData.js downloads from GitHub are not
// committed, so a plain static require() of a missing file fails the whole
// build. Resolve whatever actually exists instead, and fall back to the
// committed data when nothing was downloaded.
import {optionalJsonFiles, optionalPdfFiles} from "./optionalContext";

export const loadOptionalJson = (fileName, fallback) => {
    const key = `./${fileName}`;
    if (optionalJsonFiles && optionalJsonFiles.keys().includes(key)) {
        return optionalJsonFiles(key);
    }
    return fallback;
};

export const hasDownloadedCv = () => Boolean(optionalPdfFiles && optionalPdfFiles.keys().length > 0);
