// Webpack resolves a directory context here, so files that are not committed
// (they are downloaded by scripts/fetchData.js) do not break the build.
// Jest cannot understand require.context, so it is mapped to the .jest stub
// in package.json -> jest.moduleNameMapper.
const jsonFiles = require.context(".", false, /^\.\/fetched.*\.json$/);
const pdfFiles = require.context(".", false, /\.pdf$/);

export const optionalJsonFiles = jsonFiles;
export const optionalPdfFiles = pdfFiles;
