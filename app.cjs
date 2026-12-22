const express = require('express')
const path = require('node:path')

const app = express()
const distPath = path.join(__dirname, 'dist')

app.use(express.static(distPath))
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'))
})

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log(`Ayesha's Kitchen is listening on port ${port}`)
})
