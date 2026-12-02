const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.render('primers', {
    title: 'Primers',
    primers: [
      {
        url: 'Digital Preservation 101',
        title:
          'An introduction to the concepts, activities and considerations involved in preserving born-digital research data.',
        event:"",
        data: ""  
      },
      {
      }
    ]
  })
})
module.exports = router
