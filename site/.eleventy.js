const path = require("node:path");

module.exports = function (eleventyConfig) {
  eleventyConfig.addGlobalData("currentYear", new Date().getFullYear());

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
