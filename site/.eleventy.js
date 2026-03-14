const path = require("node:path");

function resolveTemplateProfile() {
  const raw = (process.env.PHOTO_STREAMS_TEMPLATE_PROFILE || "default").trim().toLowerCase();
  if (!raw || !/^[a-z0-9-]+$/.test(raw)) {
    return "default";
  }

  return raw;
}

module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData("currentYear", new Date().getFullYear());
  eleventyConfig.addGlobalData("templateProfile", resolveTemplateProfile());

  eleventyConfig.addPassthroughCopy({
    "src/assets": "assets"
  });

  eleventyConfig.addPassthroughCopy({
    "../streams": "streams"
  });

  eleventyConfig.addWatchTarget("../streams");

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "../public"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
