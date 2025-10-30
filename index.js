const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const Path = require('path');
const methodOverride = require('method-override');
app.use(methodOverride('_method'));
app.use(express.urlencoded({ extended: true }));


app.set('view engine', 'ejs');
app.set("views",Path.join(__dirname,"/views"));

const connection = mysql.createConnection({             
  host: 'localhost',
  user: 'root',
  password: '1234',
  database: 'rohilla_app'
});

let getRandomUser = () => {
  return [
     faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ];
}

// let q = "INSERT INTO users (id, username, email, password_hash) VALUES ?";
// let data = [];         ye bulk inseation kaise krte hai us ke leye hai ye code
// for(let i=1; i<=200; i++){
//     data.push(getRandomUser());
// }



// try {
//     connection.query(q, [data], (err, result) => {
//     if(err) throw err;
//     console.log(result);  
// } );
// } catch (err) {
//     console.log(err);
// }
// connection.end();
 
// GET ROUTES
app.get('/', (req, res) => {
  let p = "SELECT COUNT(*) FROM users";
  connection.query(p, (err, result) => {
    if (err) throw err;
    res.render('home', { userCount: result[0]['COUNT(*)'] });
  });
});

//SHOW ROUTES
app.get('/users', (req, res) => {
  let q = "SELECT * FROM users";
  connection.query(q, (err, result) => {
    if (err) throw err;
    res.render('users', { users: result });
  });
});
//EDIT ROUTES
app.get('/user/:id/edit', (req, res) => {
  let userId = req.params.id;
  let q = "SELECT * FROM users WHERE id = ?";
  connection.query(q, [userId], (err, result) => {
    if (err) throw err;
    res.render('edit', { user: result[0] });
  });
});
//UPDATE ROUTES
// app.put('/user/:id', (req, res) => {
//   let userId = req.params.id;
//   let { username, email } = req.body;
//   let q = "UPDATE users SET username = ?, email = ? WHERE id = ?";
//   connection.query(q, [username, email, userId], (err, result) => {
//     if (err) throw err;
//     res.redirect('/users');
//   });
// });
app.patch('/user/:id', (req, res) => {
  let  { id } = req.params;
  let {password: formPassword, username: newUsername} = req.body;
  let q = `SELECT * FROM users WHERE id = ${id}`;
  try{
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      if(user.password_hash != formPassword){
       res.send("Password incorrect, cannot update username");
      }else{
        let q2 = `UPDATE users SET username='${newUsername}' WHERE id=${id}`;
        connection.query(q2, (err, result) => {
          if (err) throw err;
          res.redirect('/users');
        });
      }
    });
  }catch(err){
    console.log(err);
    res.render("some error in DB")
  }
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});




// app.patch('/user/:id', (req, res) => {
//   let  { id } = req.params;
//   let {password: formPassword, username: newUsername} = req.body;
//   let q = `SELECT * FROM users WHERE id = ${id}`;
//   try{
//     connection.query(q, (err, result) => {
//       if (err) throw err;
//       let user = result[0];
//       if(user.password_hash != formPassword){
//        res.send("Password incorrect, cannot update username");
//       }else{
//         let q2 = `UPDATE users SET username='${newUsername}' WHERE id=${id}`;
//         connection.query(q2, (err, result) => {
//           if (err) throw err;
//           res.redirect('/users');
//         });
//       }
//     });
//   }catch(err){
//     console.log(err);
//     res.render("some error in DB")
//   }
// });
