
const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const router = express.Router();

const NEWS_FILE = path.join(__dirname, "..", "data", "news.json");
const NEWS_CONTENT_DIR = path.join(__dirname, "..", "data", "news");

function getArticleContent(contentFile) {
  if (!contentFile) return "";

  const filePath = path.join(NEWS_CONTENT_DIR, path.basename(contentFile));

  if (!fs.existsSync(filePath)) {
    console.warn(`News article file not found: ${contentFile}`);
    return "";
  }

  return fs.readFileSync(filePath, "utf8");
}

const VALID_CATEGORIES = [
  "News",
  "Events",
  "Learning",
  "Announcements",
  "Projects"
];

// Read published news metadata
function getNews() {
  if (!fs.existsSync(NEWS_FILE)) return [];

  const items = JSON.parse(fs.readFileSync(NEWS_FILE, "utf8"));

  return items
    .filter(item => item.status === "published")
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

// Read an article's Markdown file
function getArticleContent(contentFile) {
  if (!contentFile) {
    throw new Error("No Markdown content file specified.");
  }

  const filePath = path.resolve(NEWS_CONTENT_DIR, contentFile);
  const relativePath = path.relative(NEWS_CONTENT_DIR, filePath);

  // Prevent paths outside the news content folder
  if (
    relativePath.startsWith("..") ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error("Invalid news content file path.");
  }

  if (!fs.existsSync(filePath)) {
    throw new Error(`News content file not found: ${contentFile}`);
  }

  return fs.readFileSync(filePath, "utf8");
}

// Format publication dates
function formatDate(date) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${date}T00:00:00Z`));
}

// News listing
router.get("/", (req, res) => {
  const news = getNews();

  const featured = news.find(item => item.featured) || null;

  res.render("news", {
    title: "News & Updates",
    news: news
      .filter(item => !featured || item.slug !== featured.slug)
      .map(item => ({
        ...item,
        formattedDate: formatDate(item.date)
      })),
    featured: featured
      ? { ...featured, formattedDate: formatDate(featured.date) }
      : null,
    categories: VALID_CATEGORIES,
    hasNews: news.length > 0
  });
});

// Individual news article
router.get("/:slug", (req, res) => {
  const news = getNews();

  const item = news.find(
    article => article.slug === req.params.slug
  );

  if (!item) {
    return res.status(404).render("news-article", {
      title: "News item not found",
      notFound: true
    });
  }

  try {
    const markdown = getArticleContent(item.contentFile);

    const related = news
      .filter(article =>
        article.slug !== item.slug &&
        article.category === item.category
      )
      .slice(0, 3)
      .map(article => ({
        ...article,
        formattedDate: formatDate(article.date)
      }));

    res.render("news-article", {
      title: item.title,
      article: {
        ...item,
        formattedDate: formatDate(item.date),
        html: marked.parse(markdown),        
        hasLinks: Array.isArray(item.links) && item.links.length > 0
      },
      related
    });

  } catch (error) {
    console.error("Unable to load news article:", error);

    res.status(404).render("news-article", {
      title: "News item not found",
      notFound: true
    });
  }
});

// Export router and getNews for the static site build
module.exports = router;
module.exports.getNews = getNews;
