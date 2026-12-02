const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.render('resources', {
    title: 'Resources',
    resource_category: [
       {
        icon: "bi bi-clipboard-check",
        title: "Digital Preservation 101",
        description: "An introduction to preservation concepts, activities and considerations.",
        slug:"/primers",
        link: "Learn more",
        link_icon: "bi bi-arrow-right",
        data_category:"practices learning",
      },
      {
        icon: "bi bi-file-earmark-binary",
        title: "File Format Guidance",
        description: "Understand file formats, format characteristics and sustainability considerations.",
        slug:"/formats",
        link: "Explore formats",
        link_icon: "bi bi-arrow-right",
        data_category:"formats tools",
      },
      {
        icon: "bi bi-file-earmark-ruled",
        title: "Policies & Strategies",
        description: "Review the documents that guide preservation decisions and service activities.",
        slug:"/policies",
        link: "View documents",
        link_icon: "bi bi-arrow-right",
        data_category:"tools practices",
      },
      {
        icon: "bi bi-diagram-3",
        title: "Preservation Workflows",
        description: "Explore the activities and processes that support ongoing preservation.",
        slug:"/practices",
        link: "Explore practices",
        link_icon: "bi bi-arrow-right",
        data_category: "tools practices"
      },
      {
        icon: "bi bi-easel",
        title: "Presentations & Learning",
        description: "Browse presentations and learning materials from events and workshops.",
        slug:"#presentations",
        link: "Browse presentations",
        link_icon: "bi bi-arrow-down",
        data_category:"learning",
      },
      {
        icon: "bi bi-card-list",
        title: "Format Catalogue",
        description: "Explore file format information and related technical resources.",
        slug:"/practices",
        link: "Explore formats",
        link_icon: "bi bi-arrow-right",
        data_category:"governance practices",
      },
    ],
    
    presentations: [
      {
        url:"https://drive.google.com/file/d/1riGZel00fVprXGlYFw_hHMiOu3zfwbmW/view?usp=drive_link",
        title: 'Journey Toward a Format Policy Registry',
        size: "PDF 2.5 MB",
        event: "DPC Americas Members Forum",
        date: "April 22, 2026"
      },
      {
        url:"https://drive.google.com/file/d/1TUqbwm6wTGOjskDv3zqvRisXUwf9ffNM/view?usp=drive_link",
        title:"Journey Toward a Format Policy Registry",
        size:"PDF 2.3 MB",
        event: "Curation Clinic",
        date: "March 25, 2026",
      },
      {
        url:"https://drive.google.com/file/d/1D0x_T9aeyeoQU2mw52cQtlgC5yyPCaCw/view?usp=sharing",
        title:"Digital Preservation in HPC Environments",
        size:"PDF 1.9 MB",
        event: "Community Owned Workflows",
        date: "March 4, 2026",
      },
      {
        url:"https://drive.google.com/file/d/1PZZ4xHy6rHhMKPmnJ3J7UxXaxg-fmqpU/view?usp=drive_link",
        title:"Format Policy Registry (FRP)",
        size:"PDF 1.5 MB",
        event: "DRAC Coffee Chat",
        date: "February 25, 2026",
      },
      {
        url:"https://drive.google.com/file/d/1BiEtqLqLnD3qKquGbsTn4ylpFqRt-LlR/view?usp=drive_link",
        title:"What's Love Got to Do with It?",
        size:"PDF 851 KB",
        event: "Love Data Week Preservation Panel",
        date: "February 13, 2026",
      },
      {
        url:"https://drive.google.com/file/d/1FWyMK-gpkOUusIu8kj5zv2Ci7ZtF3GTp/view?usp=drive_link",
        title:"Appraisal for Research Data",
        size:"PDF 501 KB",
        event: "DRAC Coffee Chat",
        date: "November 19, 2025",
      },
    ]
  })
})
module.exports = router
