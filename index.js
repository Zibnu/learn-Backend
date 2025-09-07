const express = require('express')
const { Pool } = require('pg')

const app = express()
app.use(express.json())

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'users',
  password: 'zibnu',
  port: 5432,
})

app.post('/regis', async(req , res) => {
  const {username, password} = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING *",
      [username, password]
    );
    res.json({user : result.rows[0]});
  } catch (err){
    console.error(err);
    res.status(500).send("Error cok")
  }
});

app.post('/login', async( req, res) => {
  const {username,password} = req.body;
  try{
    const result = await pool.query(
      "SELECT * FROM users WHERE username = $1 AND password = $2", 
      [username, password]
    )
    if(result.rows.length > 0 ){
      res.send('Mie sukses')
    }else {
      res.status(401).send('Wrong acount')
    }
  }catch(err){
    console.error(err);
    res.status(500).send('Error brow')
  }
})

app.listen(250, () => {
  console.log("Mberrr");
})