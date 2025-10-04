const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')
const app = express()
app.use(cors())
app.use(bodyParser.json())

const SECRET = 'dev_secret_key'

// Mock courses
const courses = [
  { id:'course_1', title:'Intro to EduStream', price:499 },
  { id:'course_2', title:'Advanced React', price:999 }
]

app.post('/auth/login', (req,res) => {
  const { email } = req.body
  // very simple mock token
  const token = jwt.sign({ email }, SECRET, { expiresIn: '1h' })
  res.json({ token })
})

app.get('/courses', (req,res) => res.json({ courses }))

app.post('/cart/merge', (req,res) => {
  // In production: validate token, verify product IDs and finalize merge logic
  const auth = req.headers.authorization || ''
  let user = null
  if(auth.startsWith('Bearer ')) {
    try {
      user = jwt.verify(auth.slice(7), SECRET)
    } catch(e) { user = null }
  }
  const localItems = req.body.items || []
  // naive merge: return local items as canonical or append server-side items
  const merged = localItems // pretend we accepted them
  res.json({ user: user ? user.email : null, items: merged })
})

app.get('/user/dashboard', (req,res) => {
  res.json({ stats: { lessonsCompleted: 42, coursesEnrolled: 3 }})
})

app.listen(4000, () => console.log('Mock API listening on http://localhost:4000'))
