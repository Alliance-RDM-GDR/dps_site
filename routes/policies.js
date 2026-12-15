const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");
const router = express.Router();

const policies = [
  { slug: "preservation-policy", title: "Preservation Policy", file: "preservation-policy.md" },
  { slug: "format-strategy", title: "Format Strategy", file: "format-strategy.md" },
  { slug: "data-retention-appraisal-policy", title: "Data Retention and Appraisal Policy", file: "data-retention-appraisal-policy.md" },
  { slug: "collection-policy", title: "Collection Policy", file: "collection-policy.md" },
  { slug: "deaccession-policy", title: "Deaccession Policy", file: "deaccession-policy.md" },
  { slug: "privacy-policy", title: "Privacy Policy", file: "privacy-policy.md" },
  { slug: "terms-of-use", title: "Terms of Use", file: "terms-of-use.md" }
];

router.get("/", (req, res) => {
  res.render("policies", {
    title: "Policies & Strategies",
    policies: policies.map(p => ({ ...p, active: false }))
  });
});

router.get("/:slug", (req, res) => {
  const policy = policies.find(p => p.slug === req.params.slug);
  if (!policy) return res.status(404).send("Document not found");
  const filePath = path.join(
  __dirname,
  "..",
  "public",
  "docs",
  "policies",
  policy.file
);
  const markdown = fs.readFileSync(filePath, "utf8");
  res.render("policies", {
    title: policy.title,
    policies: policies.map(p => ({ ...p, active: p.slug === policy.slug })),
    policy: { ...policy, content: marked.parse(markdown) }
  });
});

module.exports = {
  router,
  policies
};
