# Digital Preservation Services Website
Last updated: December 2026

## Overview

The Digital Preservation Services (DPS) website is a web-based resource developed to support the Digital Preservation Services team at the Digital Research Alliance of Canada (DRAC).

The website provides access to digital preservation information, guidance, resources, and interactive tools intended to support research data management and digital preservation activities.

The website is developed using Node.js, Express, Handlebars, HTML, CSS, and JavaScript. It uses Bootstrap for responsive layouts and interface components.

The application is structured as a server-rendered website during development, with static HTML, CSS, and JavaScript files generated for deployment through GitHub Pages.

The website is designed to be modular, allowing individual pages, resources, and interactive features to be maintained and expanded independently.

## Repository Structure

The repository contains the application source code, page templates, static assets, and deployment configuration.

The general structure is as follows:

```text
dps-website/
│
├── app.js                  # Express application entry point
├── package.json            # Node.js dependencies and scripts
├── package-lock.json       # Dependency version information
│
├── views/                  # Handlebars page templates
│   ├── layouts/            # Shared page layouts
│   ├── partials/           # Reusable interface components
│   └── *.handlebars        # Individual page templates
│
├── public/                 # Static website assets
│   ├── css/                # Stylesheets
│   ├── js/                 # JavaScript
│   ├── images/             # Images and graphics
│   └── documents/          # Downloadable resources
│
├── scripts/                # Build and deployment scripts
│
├── dist/                   # Generated static website (if used)
│
└── .github/
    └── workflows/          # GitHub Actions workflows
```

## Prerequisites

Requirements depend on whether the website is being developed locally or deployed as a static site.

Common requirements include:

- Node.js (LTS version recommended).
- npm (included with Node.js).
- Git for version control.
- A GitHub account and repository access.
- A code editor.
- A modern web browser for testing.
- Internet access for externally hosted dependencies, where applicable.

The application uses the following technologies:

- **Node.js:** JavaScript runtime.
- **Express:** Web application framework.
- **Handlebars:** Server-side HTML templating.
- **Bootstrap:** Responsive layout and interface components.
- **JavaScript:** Client-side interactions and functionality.
- **GitHub Pages:** Static website hosting.
- **GitHub Actions:** Automated deployment workflow.

## Getting Started

### Cloning the Repository

Clone the repository to your local development environment:

```bash
git clone https://github.com/ORGANIZATION/REPOSITORY.git
```

Navigate to the project directory:

```bash
cd REPOSITORY
```

### Installing Dependencies

Install the required Node.js dependencies:

```bash
npm install
```

### Running the Website Locally

Start the Express application using the development command configured in `package.json`.

For example:

```bash
npm start
```

Open the local development address in a browser to view the website.

The local application allows developers to work with the Handlebars templates, shared layouts, partials, stylesheets, and JavaScript functionality.

### Building the Static Website

The website is deployed through GitHub Pages, which hosts static files rather than running a Node.js or Express application.

A static build process is therefore required to generate the HTML, CSS, JavaScript, and other assets needed for deployment.

Run the static build command configured in the repository's `package.json`.

The generated website should contain all required files and preserve the relative paths between pages and assets.

### Deploying to GitHub Pages

Deployment is managed through GitHub Actions.

The deployment workflow:

1. Checks out the repository.
2. Sets up the required build environment.
3. Installs project dependencies.
4. Generates the static website.
5. Publishes the generated files to GitHub Pages.

Changes pushed to the configured deployment branch trigger the workflow.

Deployment status and build errors can be reviewed under the **Actions** tab in the GitHub repository.

## Configuration and Customization

The website is designed to support ongoing development and the addition of new digital preservation resources and functionality.

Common areas for customization include:

**Page content and structure**
- Add or modify individual Handlebars page templates in the `views` directory.
- Update shared layouts and reusable partials.
- Maintain consistent navigation and page structure across the website.

**Styling**
- Modify CSS files to update typography, colours, spacing, layouts, and responsive behaviour.
- Use Bootstrap components and utilities where appropriate.
- Maintain consistent visual styling across pages.

**JavaScript functionality**
- Add or modify client-side interactions in the JavaScript files.
- Keep shared functionality in reusable scripts where possible.
- Ensure that interactive features continue to work in the generated static website.

**Navigation**
- Update navigation links when adding, removing, or renaming pages.
- Ensure that navigation paths are compatible with GitHub Pages deployment.
- Test active navigation states across all pages.

**Adding resources**
- Add supporting documents, images, and other resources to the appropriate asset directories.
- Update the relevant page templates to reference new resources.
- Verify that resource links resolve correctly in the deployed website.

**Deployment configuration**
- Review the GitHub Actions workflow when changing the build process.
- Ensure that the generated static files are published from the correct directory.
- Verify that relative paths and asset references work under the repository's GitHub Pages URL.

## Data Safety and Operational Considerations

The website is primarily a presentation and information resource. Consider the following when making changes:

- Test changes locally before committing them to the repository.
- Avoid committing passwords, API keys, credentials, or other sensitive information.
- Review external dependencies and their versions periodically.
- Verify that links to external resources and downloadable documents remain functional.
- Avoid introducing dependencies on server-side functionality that will not be available in the static GitHub Pages deployment.
- Ensure that interactive features do not rely on an Express server after deployment.
- Check that page content and assets are included in the static build.

## Limitations

The deployed website is hosted as a static site through GitHub Pages.

Consequently:

- Express and Node.js are used during development and the static build process but are not running on the deployed website.
- Server-side functionality, including dynamic routes and server-dependent operations, must be converted into static content or supported through an external service.
- Features requiring databases, server-side processing, authentication, or persistent user accounts require additional infrastructure.
- Client-side JavaScript functionality must operate independently in the deployed environment.
- External libraries and resources may require an internet connection.

The local development environment and deployed website may therefore behave differently where server-side functionality is involved.

## Maintenance

When updating the repository:

- Keep page templates, shared layouts, and navigation synchronized.
- Maintain consistent styling and reusable components.
- Test new and modified functionality locally.
- Verify that all internal and external links work.
- Check responsive layouts across desktop and mobile devices.
- Review accessibility, including keyboard navigation, heading structure, labels, colour contrast, and alternative text.
- Ensure that JavaScript functionality works without the Express development server.
- Test the static build before deployment.
- Review GitHub Actions for deployment errors.
- Confirm that the deployed website reflects the latest changes.
- Keep dependencies reasonably up to date.
- Document significant code changes and updates to the website.

---

## License

This work is maintained by the Digital Preservation Services team at the Digital Research Alliance of Canada.

The code is licensed under The MIT License.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

The content is license as CC-BY-NC

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc/4.0/)

## Contact Information

**Digital Preservation Services**  
Digital Research Alliance of Canada

preservation@frdr-dfdr.ca

## Related Resources

- [Digital Research Alliance of Canada](https://alliancecan.ca/)
- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [Express Documentation](https://expressjs.com/)
- [Handlebars Documentation](https://handlebarsjs.com/)
- [Bootstrap Documentation](https://getbootstrap.com/docs/)