module.exports = function(eleventyConfig) {

  // Copy static folders into _site/ (robust passthrough)
  eleventyConfig.addPassthroughCopy({
    "assets": "assets",
    "images": "images"
  });

  // Watch images so new files trigger rebuild
  eleventyConfig.addWatchTarget("images");

  return {
    dir: {
      input: ".",
      output: "_site"
    }
  };
};
