const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.render('home', {
    title: 'Home',
    first_heading: "Digital Preservation Services",
    second_heading: "Providing access to data over time",
    elevator:
      'Digital Preservation Services helps protect, maintain and provide access to research data and over time.',
    btn_gold: "Explore our services",
    btn_outline: "Learn about preservation",

    // ============================
    eyebrow_pres_journey: "A continuous process",
    quick_links: [
      {
        number: "01",
        title: 'Plan',
        description: 'Identify preservation needs, responsibilities and the risks that may affect your research data.',
      },
      {
        number: "02",
        title: 'Describe',
        description: 'Capture documentation, metadata and context so data can be understood in the future.',
      },
      {
        number: "03",
        title: 'Maintain',
        description: 'Monitor integrity, assess formats and manage changes in systems and technologies.',
      },
      {
        number: "04",
        title: 'Enable resuse',
        description: 'Support continued access and the responsible discovery, interpretation and reuse of data.',
      },
    ],

    service_overview: [
      {
        title: 'Consultation and Guidance',
        description:
          'Discuss preservation questions, requirements and possible approaches.',
        icon: 'bi bi-chat-square-text',
        url: '/services'
      },
      {
        title: 'Direct to Digital Preservation',
        description:
          "Our Direct to Digital Preservation workflow allows users to use Digital Preservation Services without the repository layer.",
        icon: 'bi bi-clipboard2-check',
        url: '/services'
      },
      {
        title: 'Services Overview',
        description:
          'For those that want to learn about what we do, DPS would be happy to provide an overview.',
        icon: 'bi bi-file-earmark-binary',
        url: '/services'
      },
      
    ]
  })
})

module.exports = router
