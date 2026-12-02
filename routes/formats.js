const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
  res.render('formats', {
    title: 'Formats',
    
    
  })
})
module.exports = router
