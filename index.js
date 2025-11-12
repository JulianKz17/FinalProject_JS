
const express = require('express')
const cors = require('cors')
const mysql = require('mysql2')
require('dotenv').config()
const app = express()

app.use(cors())
app.use(express.json())

const connection = mysql.createConnection(process.env.DATABASE_URL)

app.get('/', (req, res) => {
    res.send('Hiiii')
})

app.get('/games_data', (req, res) => {
    connection.query(
        'SELECT * FROM games_data',
        function (err, results, fields) {
            res.send(results)
        }
    )
})

app.get('/games_data/:id', (req, res) => {
    const id = req.params.id;
    connection.query(
        'SELECT * FROM games_data WHERE id = ?', [id],
        function (err, results, fields) {
            res.send(results)
        }
    )
})

app.post('/games_data', (req, res) => {
    connection.query(
        'INSERT INTO `games_data` (`title`, `genre`, `image`, `release_year`, `detail`) VALUES (?, ?, ?, ?, ?)',
        [req.body.title, req.body.genre, req.body.image, req.body.release_year, req.body.detail],
         function (err, results, fields) {
            if (err) {
                console.error('Error in POST /games_data:', err);
                res.status(500).send('Error adding games data');
            } else {
                res.status(200).send(results);
            }
        }
    )
})

app.put('/games_data', (req, res) => {
    connection.query(
        'UPDATE `games_data` SET `title`=?, `genre`=?, `image`=?, `release_year`=?, `detail`=? WHERE id =?',
        [req.body.title, req.body.genre, req.body.image, req.body.release_year, req.body.detail, req.body.id],
         function (err, results, fields) {
            res.send(results)
        }
    )
})

app.delete('/games_data', (req, res) => {
    connection.query(
        'DELETE FROM `games_data` WHERE id =?',
        [req.body.id],
         function (err, results, fields) {
            res.send(results)
        }
    )
})

app.listen(process.env.PORT || 4000, () => {
    console.log('CORS-enabled web server listening on port 4000')
})

// export the app for vercel serverless functions
module.exports = app;