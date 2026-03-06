const fs = require("node:fs");
const path = require("node:path");

function readJson(filePath) {
  const content = fs.readFileSync(filePath, "utf8");
  return JSON.parse(content);
}

function parseDateDescending(left, right) {
  const leftTime = Date.parse(left.date);
  const rightTime = Date.parse(right.date);
  return rightTime - leftTime;
}

module.exports = function () {
  const indexPath = path.join(__dirname, "..", "..", "..", "streams", "index.json");
  const indexData = readJson(indexPath);

  const streams = (indexData.streams || []).map((stream) => {
    const metadataPath = path.join(
      __dirname,
      "..",
      "..",
      "..",
      "streams",
      stream.id,
      "metadata.json"
    );

    const metadata = readJson(metadataPath);
    const photos = [...(metadata.photos || [])].sort(parseDateDescending);

    return {
      ...stream,
      ...metadata,
      photos
    };
  });

  streams.sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));

  return {
    streams
  };
};
