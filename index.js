
const express = require('express');// For creating the server and handling routes
const bcrypt = require('bcrypt'); // For hashing passwords when adding new users
const app = express();
 const port = 3000;  
    const path = require('path');  
 const methodOverride = require('method-override');
  const {v4 : createId} = require('uuid');  // For generating unique IDs for new users 
   
    app.use(methodOverride('_method'));
   app.use(express.json()); 
   app.use(express.urlencoded({ extended: true }));
    app.set('view engine', 'ejs'); 
        app.set('views', path.join(__dirname, 'views'));

   app.use(express.static(path.join(__dirname, 'public')));   

 
const { faker, fa } = require('@faker-js/faker');    
 const mysql = require('mysql2');


  
  const connection = mysql.createConnection({
    host     : 'localhost',
    user     : 'root',
    password : 'Soyam2005@',
    database : 'RandomUsers'
  });
   
     // Connect to the database
     connection.connect((err) => { 

        if (err) {
          console.error('Error connecting to the database:', err);
          return;
        }             
        console.log('Connected to the database.');
      } );    
       
    
   




     try{
    connection.query("USE RANDOMUSERS",(err , results) => {
        if (err) throw err;
        // console.log("Tables in the database:", results);     
    });
  } catch(err){
    console.error('Error executing query:', err);
  }
    
   


  // let q2 = "SELECT * FROM users";
  //    try{
  //   connection.query(q2,(err , results) => {
  //      if (err) throw err;
  //        console.log(results);     
  //   });
  // } catch(err){
  //   console.error('Error executing query:', err);
  // }
  

// Get home page
   app.get('/', (req, res) => { 
     let q3 = `SELECT count(*) from users`;
     try{
         connection.query(q3, (err , result) => {
              if (err) throw err;
             let count = result[0]["count(*)"];  
        
                 res.render('index.ejs', {count});

         });
     }   catch(err){
    console.error('Error executing query:', err);
  } 
  });

    // Get users list page
  app.get('/users', (req, res) => {
  const q4 = `SELECT * FROM users`;

  connection.query(q4, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).send('Database error');
    }

    res.render('users.ejs', { users: result });
  });
});

// Get user detail page
   app.get('/users/:id', (req, res) => {
        const userId = req.params.id;
        const q5 = `SELECT * FROM users WHERE id = ?`;

        connection.query(q5, [userId], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Database error');
            }
            if (result.length === 0) {
                return res.status(404).send('User not found');  
            }
           res.render('includes/userDetail.ejs', { user: result[0] });
        }); 

   });

   // Update user details
   app.patch('/users/:id', (req, res) => {
        const userId = req.params.id;
    const q6 = `UPDATE users
                 SET username = ?, role = ?, skills = ?, country = ?, city = ?, email = ?, phone = ?, avatar = ?
                 WHERE id = ?`;
        const values = [
            req.body.username,
            req.body.role,
            req.body.skills,
            req.body.country,
            req.body.city,
            req.body.email,
            req.body.phone,
             req.body.editAvatar,
            userId
        ];

        connection.query(q6, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).send('Database error');
            }
            console.log(result);
            res.redirect(`/users/${userId}`);
        });
       
   });
   
  // Delete user
  app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  const password  = req.body.password;
  if (password !== "soyam123") {
 return res.status(403).json({ message :"Incorrect password. Deletion not allowed."});
}
  const q = "DELETE FROM users WHERE id = ?";

  connection.query(q, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "DB error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted Successfully!" });
  });
});

 // Add new user 
    app.get('/new', (req, res) => {
        res.render('newUser.ejs');
    });


 /*  app.post('/new' , (req, res) => { 
      const q7 = `INSERT INTO users (id, username, email, password, role, city, country, avatar) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
      const newUserId = createId();
      const values = [
        newUserId,
        req.body.username,
        req.body.email,
        req.body.password,
        req.body.role,
        req.body.city,
        req.body.country,
        req.body.avatar
      ];
        
     connection.query(q7 , values, (err, result) => {
     if (err) {
      console.error(err);
      return res.status(500).json({ message: "Database error while adding user" });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message:"Failed to add user."});
      }

      res.status(200).json({ message: "User added Successfully!" });
        
      });   
   });
*/

app.post("/new", async (req, res) => {  
  try {
    const {
      username,
      email,
      password,
      role,
      skills,
      phone,
      city,
      country,
      avatar
    } = req.body;

    // Basic validation
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const q7 = `
      INSERT INTO users
      (id, username, email, password, role,skills ,phone , city, country, avatar)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      createId(),
      username,
      email,
      hashedPassword,
      role || null,
      skills || null,
      phone || null,
      city || null,
      country || null,
      avatar || null
    ];

    connection.query(q7, values, (err, result) => {
      if (err) {
        console.error(err);
        return res
          .status(500)
          .json({ message: "Database error while adding user" });
      }

      res.status(200).json({ message: "User added successfully!" });
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});



    app.listen(port, () => {
        console.log(`Server is running on http://localhost:${port}`);
    });
  



// connection.end();  // Close the database connection