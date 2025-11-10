require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000



const randomData = {
  "id": 1024,
  "name": "Aurora Fields",
  "active": true,
  "tags": ["sunrise", "nature", "photography"],
  "stats": {
    "views": 1587,
    "likes": 342,
    "shares": 47
  }
  };

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('About page')
})

app.get('/form', (req, res) => {
    res.json(randomData);
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
