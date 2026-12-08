module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("styles.css");
  eleventyConfig.addPassthroughCopy("*.js");
  eleventyConfig.addPassthroughCopy("fun-facts.js");
  eleventyConfig.addPassthroughCopy("stickersheet.png");
  eleventyConfig.addPassthroughCopy("stickersheet.webp");
  eleventyConfig.addPassthroughCopy("gradient.mp4");
  eleventyConfig.addPassthroughCopy("song.mp3");
  eleventyConfig.addPassthroughCopy("dashboard.png");
  eleventyConfig.addPassthroughCopy("reschedule.png");
  eleventyConfig.addPassthroughCopy("dashboard.webp");
  eleventyConfig.addPassthroughCopy("reschedule.webp");
  eleventyConfig.addPassthroughCopy("exhibition.webp");
  eleventyConfig.addPassthroughCopy("kadoff-lship.webp");
  eleventyConfig.addPassthroughCopy("exhibition.png");
  eleventyConfig.addPassthroughCopy("kadoff-lship.png");
};