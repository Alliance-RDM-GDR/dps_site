const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const router = express.Router();


// -------------------------
// Policy definitions
// -------------------------

const policies = [
    {
        slug: "terms-of-use",
        title: "Terms of Use",
        file: "terms-of-use.md"
    },
    {
        slug: "preservation-policy",
        title: "Preservation Policy",
        file: "preservation-policy.md"
    },
    {
        slug: "collection-policy",
        title: "Collection Policy",
        file: "collection-policy.md"
    },
    {
        slug: "deaccession-policy",
        title: "Deaccession Policy",
        file: "deaccession-policy.md"
    },
    {
      slug: "privacy-policy",
      title: "Privacy Policy",
      file: "privacy-policy.md"
    },
    {
      slug: "data-retention-appraisal-policy",
      title: "Data Retention and Appraisal Policy",
      file: "data-retention-appraisal-policy.md"
    },
    {
      slug: "format-strategy",
      title: "Format Strategy",
      file: "format-strategy.md"
    },
];


// -------------------------
// Default policy
// -------------------------

router.get("/", (req, res) => {
    res.redirect("/policies/terms-of-use");
});


// -------------------------
// Display selected policy
// -------------------------

router.get("/:slug", (req, res) => {

    const policy = policies.find(
        p => p.slug === req.params.slug
    );

    if (!policy) {
        return res.status(404).send("Policy not found");
    }

    const filePath = path.join(
        __dirname,
        "..",
        "policies",
        policy.file
    );

    const markdown = fs.readFileSync(filePath, "utf8");

    const content = marked.parse(markdown);

    const navigation = policies.map(p => ({
        ...p,
        active: p.slug === policy.slug
    }));

    res.render("policies", {
        policies: navigation,
        policy: {
            ...policy,
            content
        }
    });
});


module.exports = router;