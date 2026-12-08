module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles.css");
  eleventyConfig.addPassthroughCopy("*.js");
  eleventyConfig.addPassthroughCopy("fun-facts.js");
  eleventyConfig.addPassthroughCopy("stickersheet.png");
  eleventyConfig.addPassthroughCopy("stickersheet.webp");
  eleventyConfig.addPassthroughCopy("gradient.mp4");
  eleventyConfig.addPassthroughCopy("song.mp3");
};