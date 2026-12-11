import express from 'express'
import { getLPS } from "./util.js";
const app = express()

app.get('/', (req, res) => {
  res.send(`
        This is Longest Palindromic Subsequence API.
        \nUse /lps endpoint with str1 query parameter to get the result.
        `);

})



app.get('/lps', getLPS)

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})

