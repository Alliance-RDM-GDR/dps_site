
const { series, src, dest } = require('gulp');
const fs = require('fs');
const path = require('path');
const { glob } = require('glob');

const app = require('./app');
const { policies } = require('./routes/policies');
const { activities } = require("./routes/activities");
const { services } = require("./routes/services");
const { getNews } = require("./routes/news");

const VIEWS_DIR = path.join(__dirname, 'views');
const DIST_DIR = path.join(__dirname, 'dist');

// Discover regular pages from Handlebars templates
async function discoverPages() {
  const files = await glob('**/*.handlebars', {
    cwd: VIEWS_DIR,
    ignore: [
      'layouts/**',
      'partials/**',
      'news-article.handlebars'
    ]
  });

  return files.map(file => {
    const relativePath = file
      .replace(/\.handlebars$/, '')
      .replace(/\\/g, '/');

    const route = ['home', 'index'].includes(relativePath)
      ? '/'
      : `/${relativePath}`;

    const output = route === '/'
      ? 'index.html'
      : path.join(relativePath, 'index.html');

    return {
      route,
      output
    };
  });
}

// Discover pages generated from Markdown policies
function discoverPolicyPages() {
  return policies.map(policy => ({
    route: `/policies/${policy.slug}`,
    output: path.join('policies', policy.slug, 'index.html')
  }));
}

// Discover pages generated from practice activities
function discoverActivitiesPages() {
  return activities.map(activity => ({
    route: `/activities/${activity.slug}`,
    output: path.join("activities", activity.slug, "index.html")
  }));
}

// Discover pages generated from services
function discoverServicePages() {
  return services.map(service => ({
    route: `/services/${service.slug}`,
    output: path.join("services", service.slug, "index.html")
  }));
}

// Discover pages generated from published news articles.
function discoverNewsPages() {
  return getNews().map(item => ({
    route: `/news/${item.slug}`,
    output: path.join('news', item.slug, 'index.html')
  }));
}

// Remove previous build
async function clean() {
  await fs.promises.rm(DIST_DIR, {
    recursive: true,
    force: true
  });

  console.log('Previous build removed');
}

// Render all discovered pages
async function renderPages() {
  const regularPages = await discoverPages();
  const policyPages = discoverPolicyPages();
  const practicePages = discoverActivitiesPages();
  const servicePages = discoverServicePages();
  const newsPages = discoverNewsPages();

  const pages = [
    ...regularPages,
    ...policyPages,
    ...practicePages,
    ...servicePages,
    ...newsPages
  ];
  // Remove duplicate routes
  const uniquePages = [
    ...new Map(pages.map(page => [page.route, page])).values()
  ];

  console.log(`Found ${regularPages.length} regular page templates`);
  console.log(`Found ${policyPages.length} policy documents`);
  console.log(`Found ${newsPages.length} published news articles`);

  console.log(`Rendering ${uniquePages.length} pages`);

  const server = app.listen(0, '127.0.0.1');

  try {
    await new Promise((resolve, reject) => {
      server.once('listening', resolve);
      server.once('error', reject);
    });

    const port = server.address().port;

    for (const page of uniquePages) {
      const url = `http://127.0.0.1:${port}${page.route}`;
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(
          `Failed to render ${page.route}: HTTP ${response.status}`
        );
      }

      const html = await response.text();
      const output = path.join(DIST_DIR, page.output);

      await fs.promises.mkdir(path.dirname(output), {
        recursive: true
      });

      await fs.promises.writeFile(output, html, 'utf8');

      console.log(`Generated: ${page.output}`);
    }
  } finally {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });

    console.log('Temporary rendering server stopped');
  }
}

async function applyBasePath() {
  const basePath = process.env.SITE_BASE_PATH || "";

  if (!basePath) return;

  async function processDirectory(directory) {
    const entries = await fs.promises.readdir(directory, {
      withFileTypes: true
    });

    for (const entry of entries) {
      const filePath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        await processDirectory(filePath);
      } else if (/\.(html|css)$/.test(entry.name)) {
        let content = await fs.promises.readFile(filePath, "utf8");

        content = content.replace(
          /(\b(?:href|src|action)\s*=\s*["'])\/(?!\/)/g,
          `$1${basePath}/`
        );

        content = content.replace(
          /url\(\s*(["']?)\/(?!\/)/g,
          `url($1${basePath}/`
        );

        await fs.promises.writeFile(filePath, content, "utf8");
      }
    }
  }

  await processDirectory(DIST_DIR);
}
// Copy CSS, JavaScript, images and other public assets
function copyAssets() {
  return src(
    [
      'public/**/*',
      '!public/policies/**/*.md'
    ],
    {
      cwd: __dirname,
      base: path.join(__dirname, 'public'),
      dot: true,
      encoding: false,
      allowEmpty: true
    }
  ).pipe(dest(DIST_DIR));
}

exports.clean = clean;
exports.renderPages = renderPages;
exports.copyAssets = copyAssets;
exports.discoverPages = discoverPages;
exports.discoverPolicyPages = discoverPolicyPages;
exports.discoverActivitiesPages = discoverActivitiesPages;
exports.discoverServicePages = discoverServicePages;
exports.discoverNewsPages = discoverNewsPages;

exports.build = series(
  clean,
  renderPages,
  copyAssets,
  applyBasePath
);

exports.default = exports.build;
