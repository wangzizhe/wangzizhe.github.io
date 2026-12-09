import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import { posts } from "../posts.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const siteUrl = "https://wangzizhe.github.io";
const generatedStart = "<!-- GENERATED:SEO:START -->";
const generatedEnd = "<!-- GENERATED:SEO:END -->";
const styleVersion = assetVersion("styles.css");
const homeScriptVersion = assetVersion("blog-index.js");
const themeScriptVersion = assetVersion("theme-toggle.js");
const footerTemplate = read("templates/footer.html").trimEnd();
const themeInit = read("templates/theme-init.html").trimEnd();
const navControlsTemplate = read("templates/nav-controls.html").trimEnd();
const postShareTemplate = read("templates/post-share.html").trimEnd();

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function assetVersion(relativePath) {
  return createHash("sha256").update(read(relativePath)).digest("hex").slice(0, 12);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeXml(value) {
  return escapeHtml(value).replaceAll("'", "&apos;");
}

function validatePosts(posts) {
  const errors = [];
  const hrefs = new Set();

  if (!Array.isArray(posts) || posts.length === 0) {
    return ["posts.js must export a non-empty posts array"];
  }

  posts.forEach((post, index) => {
    if (!post || typeof post !== "object") {
      errors.push(`post ${index + 1}: expected an object`);
      return;
    }
    const parsedDate = new Date(`${post.date}T00:00:00Z`);
    if (typeof post.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(post.date) ||
        !Number.isFinite(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== post.date) {
      errors.push(`post ${index + 1}: invalid date`);
    }
    if (index > 0 && posts[index - 1]?.date < post.date) {
      errors.push(`post ${index + 1}: posts must be ordered newest first`);
    }

    for (const lang of ["zh", "en"]) {
      const localized = post[lang];
      if (typeof localized?.title !== "string" || !localized.title.trim() || typeof localized?.href !== "string" || !localized.href) {
        errors.push(`post ${index + 1}: missing ${lang} title or href`);
        continue;
      }
      if (!/^posts\/[a-z0-9-]+\.html$/.test(localized.href)) {
        errors.push(`invalid article path: ${localized.href}`);
        continue;
      }
      if (hrefs.has(localized.href)) {
        errors.push(`duplicate href: ${localized.href}`);
      }
      hrefs.add(localized.href);
      if (Object.hasOwn(localized, "previousHref")) {
        const previous = localized.previousHref;
        if (typeof previous !== "string" || !/^posts\/[a-z0-9-]+\.html$/.test(previous)) {
          errors.push(`post ${index + 1}: invalid ${lang} previous article path`);
        } else if (hrefs.has(previous)) {
          errors.push(`duplicate href: ${previous}`);
        } else {
          hrefs.add(previous);
        }
      }
      if (!fs.existsSync(path.join(root, "content", localized.href))) {
        errors.push(`missing article source: content/${localized.href}`);
      }
    }
  });

  return errors;
}

function renderCards(posts, lang, prefix) {
  const readMore = lang === "zh" ? "继续阅读" : "Read More";
  const labelSeparator = lang === "zh" ? "：" : ": ";
  return posts
    .map((post) => {
      const localized = post[lang];
      const summary = localized.summary
        ? `\n            <p>${escapeHtml(localized.summary)}</p>`
        : "";
      return `          <article class="post-card">
            <time class="meta" datetime="${post.date}">${post.date}</time>
            <h2>${escapeHtml(localized.title)}</h2>${summary}
            <a class="post-card-link" href="${prefix}${escapeHtml(localized.href)}" aria-label="${escapeHtml(readMore + labelSeparator + localized.title)}"><span class="post-card-link-text">${readMore}</span></a>
          </article>`;
    })
    .join("\n");
}

function renderTemplate(template, values) {
  return template.replace(/{{([A-Z0-9_]+)}}/g, (placeholder, key) => {
    if (!Object.hasOwn(values, key)) throw new Error(`Unresolved template value: ${key}`);
    return values[key];
  });
}

function sharedValues(lang, prefix, zhHref, enHref) {
  const english = lang === "en";
  const values = {
    LANG: english ? "en" : "zh-CN",
    PREFIX: prefix,
    STYLE_VERSION: styleVersion,
    THEME_SCRIPT_VERSION: themeScriptVersion,
    FOOTER_NOTICE: english
      ? "Without permission, no content on this site may be used for<br />AI model training, fine-tuning, evaluation, or dataset construction."
      : "未经授权，禁止将本站任何内容<br />用于人工智能模型训练、微调、评测或数据集构建。"
  };
  return {
    ...values,
    NAV_CONTROLS: renderTemplate(navControlsTemplate, {
      ZH_HREF: zhHref,
      EN_HREF: enHref,
      ZH_ACTIVE: english ? "" : " is-active",
      EN_ACTIVE: english ? " is-active" : "",
      ZH_CURRENT: english ? "" : ' aria-current="page"',
      EN_CURRENT: english ? ' aria-current="page"' : ""
    }),
    FOOTER: renderTemplate(footerTemplate, values),
    THEME_INIT: themeInit
  };
}

function renderHomePage(template, posts, lang, prefix) {
  const english = lang === "en";
  const title = "Wang Zizhe";
  const description = english
    ? "Wang Zizhe’s personal blog on startup insights and reflections on life."
    : "Wang Zizhe 的个人博客，记录创业思考与生活观察。";
  return renderTemplate(template, {
    ...sharedValues(lang, prefix, english ? "../" : "./", english ? "./" : "en/"),
    HOME_SCRIPT_VERSION: homeScriptVersion,
    PAGE_TITLE: escapeHtml(title),
    DESCRIPTION: escapeHtml(description),
    SEO: homeSeo(lang, title, description),
    HERO_TITLE: english ? "Hi" : "嗨",
    HERO_TEXT: english
      ? "Thoughts and practice in technology, product, my startup journey, and life."
      : "这里分享我在技术、产品、创业与生活中的思考与实践。",
    POST_CARDS: renderCards(posts, lang, prefix)
  });
}

function jsonLd(data) {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
}

function homeSeo(lang, title, description) {
  const english = lang === "en";
  const url = `${siteUrl}${english ? "/en/" : "/"}`;
  const locale = english ? "en_US" : "zh_CN";
  const alternateLocale = english ? "zh_CN" : "en_US";
  return `    ${generatedStart}
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="zh-CN" href="${siteUrl}/" />
    <link rel="alternate" hreflang="en" href="${siteUrl}/en/" />
    <link rel="alternate" hreflang="x-default" href="${siteUrl}/" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${locale}" />
    <meta property="og:locale:alternate" content="${alternateLocale}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <script type="application/ld+json">${jsonLd({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: title,
      url,
      inLanguage: english ? "en" : "zh-CN"
    })}</script>
    ${generatedEnd}`;
}

function articleSeo(post, lang, url, description) {
  const localized = post[lang];
  const otherLang = lang === "zh" ? "en" : "zh";
  const alternateUrl = `${siteUrl}/${post[otherLang].href}`;
  const zhUrl = `${siteUrl}/${post.zh.href}`;
  const language = lang === "zh" ? "zh-CN" : "en";
  return `    ${generatedStart}
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="${language}" href="${url}" />
    <link rel="alternate" hreflang="${lang === "zh" ? "en" : "zh-CN"}" href="${alternateUrl}" />
    <link rel="alternate" hreflang="x-default" href="${zhUrl}" />
    <meta property="og:type" content="article" />
    <meta property="og:title" content="${escapeHtml(localized.title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:locale" content="${lang === "zh" ? "zh_CN" : "en_US"}" />
    <meta property="article:published_time" content="${post.date}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${escapeHtml(localized.title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <script type="application/ld+json">${jsonLd({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: localized.title,
      description,
      datePublished: post.date,
      inLanguage: language,
      url,
      author: { "@type": "Person", name: "Wang Zizhe" }
    })}</script>
    ${generatedEnd}`;
}

function renderPostShare(lang, url, title) {
  const english = lang === "en";
  const encodedUrl = encodeURIComponent(url);
  return renderTemplate(postShareTemplate, {
    SHARE_LABEL: english ? "Share this article" : "分享这篇文章",
    SHARE_ACTION: english ? "Share on" : "分享到",
    LINKEDIN_HREF: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    WHATSAPP_HREF: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    X_HREF: escapeHtml(`https://x.com/intent/post?text=${encodeURIComponent(title)}&url=${encodedUrl}`)
  });
}

function renderArticlePage(template, post, lang) {
  const english = lang === "en";
  const localized = post[lang];
  const description = localized.summary || localized.title;
  const url = `${siteUrl}/${localized.href}`;
  const body = read(path.join("content", localized.href))
    .trimEnd()
    .split("\n")
    .map((line) => (line ? `        ${line}` : ""))
    .join("\n");
  const values = {
    ...sharedValues(lang, "../", `./${path.basename(post.zh.href)}`, `./${path.basename(post.en.href)}`),
    HOME_HREF: english ? "../en/" : "../",
    PAGE_TITLE: escapeHtml(`${post.date} ${localized.title} | Wang Zizhe`),
    DESCRIPTION: escapeHtml(description),
    SEO: articleSeo(post, lang, url, description),
    BACK_LABEL: english ? "Back to Home" : "返回首页",
    DATE: post.date,
    POST_TITLE: escapeHtml(localized.title),
    ARTICLE_BODY: body,
    SHARE_LINKS: renderPostShare(lang, url, localized.title.trim())
  };

  return renderTemplate(template, values);
}

function sitemap(posts) {
  const urls = [
    { loc: `${siteUrl}/`, lastmod: posts[0].date },
    { loc: `${siteUrl}/en/`, lastmod: posts[0].date },
    ...posts.flatMap((post) => [
      { loc: `${siteUrl}/${post.zh.href}`, lastmod: post.date },
      { loc: `${siteUrl}/${post.en.href}`, lastmod: post.date }
    ])
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(({ loc, lastmod }) => `  <url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod></url>`).join("\n")}
</urlset>
`;
}

function expectedFiles(posts) {
  const files = new Map();
  const articleTemplate = read("templates/post.html");
  const homeTemplate = read("templates/home.html");
  for (const [file, lang, prefix] of [
    ["index.html", "zh", ""],
    ["en/index.html", "en", "../"]
  ]) {
    files.set(file, renderHomePage(homeTemplate, posts, lang, prefix));
  }

  for (const post of posts) {
    for (const lang of ["zh", "en"]) {
      const { href: file, previousHref, title } = post[lang];
      files.set(file, renderArticlePage(articleTemplate, post, lang));
      if (previousHref) {
        const target = `./${path.basename(file)}`;
        files.set(previousHref, `<!doctype html>
<html lang="${lang === "zh" ? "zh-CN" : "en"}">
  <head>
    <meta charset="UTF-8" />
    <title>${escapeHtml(title)}</title>
    <link rel="canonical" href="${siteUrl}/${file}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body><a href="${target}">${escapeHtml(title)}</a></body>
</html>
`);
      }
    }
  }

  files.set("sitemap.xml", sitemap(posts));
  return files;
}

function* srcsetUrls(srcset) {
  let remaining = srcset;
  while (true) {
    // A URL token can contain commas, including the separator in a data URL.
    const candidate = /^[,\t\n\f\r ]*([^\t\n\f\r ]+)/.exec(remaining);
    if (!candidate) return;
    const token = candidate[1];
    const url = token.replace(/,+$/, "");
    yield url;
    remaining = remaining.slice(candidate[0].length);
    if (url === token) remaining = remaining.replace(/^[^,]*,?/, "");
  }
}

function verifyLocalReferences(files) {
  const errors = [];
  for (const [file, content] of files) {
    if (!file.endsWith(".html")) continue;
    const attributes = /(?:^|\s)(href|src|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g;
    for (const [, attribute, doubleQuoted, singleQuoted, unquoted] of content.matchAll(attributes)) {
      const value = doubleQuoted ?? singleQuoted ?? unquoted;
      const references = attribute === "srcset" ? srcsetUrls(value) : [value];
      for (const reference of references) {
        const pathname = reference.split(/[?#]/)[0];
        if (!pathname || /^(?:https?:|mailto:|tel:|data:|\/\/)/i.test(pathname)) continue;
        const base = pathname.startsWith("/") ? root : path.join(root, path.dirname(file));
        const target = path.resolve(base, pathname.replace(/^\//, ""), pathname.endsWith("/") ? "index.html" : "");
        const relative = path.relative(root, target).split(path.sep).join("/");
        const generatedArticle = relative.startsWith("posts/") && relative.endsWith(".html");
        if (generatedArticle ? !files.has(relative) : !fs.existsSync(target) && !files.has(relative)) {
          errors.push(`${file} -> ${reference}`);
        }
      }
    }
  }
  return errors;
}

const errors = validatePosts(posts);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const files = expectedFiles(posts);
const referenceErrors = verifyLocalReferences(files);
if (referenceErrors.length) {
  console.error(referenceErrors.join("\n"));
  process.exit(1);
}

// posts/ contains generated pages only; article sources live in content/posts/.
const orphaned = fs.existsSync(path.join(root, "posts"))
  ? fs.readdirSync(path.join(root, "posts"), { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => `posts/${entry.name}`)
    .filter((file) => !files.has(file))
  : [];
if (checkOnly && orphaned.length) {
  console.error(`Orphaned generated articles:\n${orphaned.join("\n")}\nRun: node scripts/build.mjs`);
  process.exit(1);
}

const stale = [];
for (const [file, expected] of files) {
  const fullPath = path.join(root, file);
  const current = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, "utf8") : null;
  if (current === expected) continue;
  if (checkOnly) stale.push(file);
  else {
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, expected);
  }
}

if (stale.length) {
  console.error(`Generated files are stale:\n${stale.join("\n")}\nRun: node scripts/build.mjs`);
  process.exit(1);
}

if (!checkOnly) {
  for (const file of orphaned) fs.unlinkSync(path.join(root, file));
}

console.log(checkOnly ? "Generated files and links are valid." : `Generated ${files.size} files.`);
