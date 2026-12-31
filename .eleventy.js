module.exports = function (eleventyConfig) {

    eleventyConfig.addPassthroughCopy("src/assets");
    eleventyConfig.addPassthroughCopy("src/robots.txt");
    eleventyConfig.addPassthroughCopy("src/sitemap.xml");

    // Temporarily add landscaping assets to the passthrough for demo
    eleventyConfig.addPassthroughCopy("src/landscaping"); 

    return {
        // htmlTemplateEngine: "njk",
        dir: {
            input: "src",
            output: "dist",
            includes: "_includes"
        }
    };

};