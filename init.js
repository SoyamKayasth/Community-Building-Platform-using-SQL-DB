// Code to initialize the database with 100 random user data using Faker.js and MySQL2



 const { faker } = require('@faker-js/faker');    
 const mysql = require('mysql2');
  const {v4 : createId} = require('uuid');  // For generating unique IDs for new users 


  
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
     
      
// Use the database

     try{
    connection.query("USE RANDOMUSERS",(err , results) => {
        if (err) throw err;
        //  console.log("Tables in the database:", results);     
    });
  } catch(err){
    console.error('Error executing query:', err);
  }
    
   


// Define a mapping of roles to relevant skills

const roleSkillsMap = {
  "Software Engineer": ["JavaScript", "Node.js", "SQL", "Git"],
  "Frontend Developer": ["HTML", "CSS", "JavaScript", "React"],
  "Backend Developer": ["Node.js", "Express.js", "MongoDB", "SQL"],
  "Full Stack Developer": ["React", "Node.js", "MongoDB", "Express.js"],
  "Web Developer": ["HTML", "CSS", "JavaScript", "PHP"],
  "Mobile App Developer": ["Flutter", "React Native", "Kotlin", "Swift"],
  "DevOps Engineer": ["Docker", "Kubernetes", "AWS", "CI/CD"],
  "Cloud Engineer": ["AWS", "Azure", "GCP", "Terraform"],
  "Data Scientist": ["Python", "Pandas", "Machine Learning", "SQL"],
  "Data Analyst": ["SQL", "Excel", "Power BI", "Python"],
  "Machine Learning Engineer": ["Python", "TensorFlow", "PyTorch", "Scikit-learn"],
  "AI Engineer": ["Python", "Deep Learning", "NLP", "TensorFlow"],
  "Cybersecurity Analyst": ["Network Security", "Ethical Hacking", "SIEM", "Firewalls"],
  "System Administrator": ["Linux", "Shell Scripting", "Networking", "Servers"],
  "Network Engineer": ["Routing", "Switching", "Firewall", "TCP/IP"],
  "QA Engineer": ["Selenium", "Jest", "Manual Testing", "Automation"],
  "UI/UX Designer": ["Figma", "Adobe XD", "Wireframing", "Prototyping"],
  "Product Manager (Tech)": ["Agile", "Scrum", "Roadmapping", "Stakeholder Management"]
};



// Generate random users with relevant skills based on their roles
const roles = Object.keys(roleSkillsMap);

const createRandomUser = () => {
   const role = faker.helpers.arrayElement(roles);
  const skills = faker.helpers.arrayElements(roleSkillsMap[role], 4).join(', ');
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(10),
    role, 
    skills,
    faker.phone.number('+## ##########'),
    faker.location.city(),
    faker.location.country(),
    faker.image.avatar()
  ];
};
 const user = faker.helpers.multiple(createRandomUser, {
   count: 100,
 });  


// Insert multiple records using a single query

   let q = "INSERT INTO users (Id, username, email,password, role, skills, phone, city, country, avatar) VALUES ?";
  //  Insert multiple records using a single query
      try{
    connection.query(q, [user] ,(err , results) => {
        if (err) throw err;
        //  console.log("Number of records inserted: " + results);     
         console.log(results);
    });
  } catch(err){
    console.error('Error executing query:', err);
  }
