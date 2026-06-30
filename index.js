// index.js
require('dotenv').config()
// or import 'dotenv/config' // for esm

// console.log(`Hello ${process.env.HELLO}`)
const express = require('express');  // this is one style of js and both of these are same 
// import express from "express" // these are two sytles of js 
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter',(req,res) =>{
    res.send('hiteshdotcom')
})

app.get('/login',(req,res) =>{
    res.send('<h1>Please Aditya Soni login here</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})