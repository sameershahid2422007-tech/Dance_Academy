const express = require("express")
const app = express();
const path = require('path');
const port = 8000;
// Mongoose added
const mongoose = require('mongoose');
const bodyparser = require('body-parser');

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/contactDance');

  
}

// mongoose sechema
const contactSchema = new mongoose.Schema({
  Name: String,
  Email: String,
  address: String,
  Phone: String,
  desc: String,
});

const Contact = mongoose.model('Contact', contactSchema);

// EXPRESS SPECIFIC STUFF 
// For serving static files 
app.use('/static', express.static('static'))
// When we use html forms 
app.use(express.urlencoded())



// PUG SPECIFIC STUFF 

// Set the templete engine as pug 
app.set('view engine', 'pug')

// import veiws folder and set directory
app.set('views', path.join(__dirname, 'views'))
// our pug demo endpoint

app.get("/",(req,res)=>{
    res.render('index', {
    title: 'Hy',
    message: 'Hello my friends'
})
})


// ENDPOINTS 
app.get('/', (req,res)=>{
    const params = {};
    
    // 200 for professional web 
    res.status(200).render('home.pug',params)
})
app.get('/contact', (req,res)=>{
    const params = {};
    
    // 200 for professional web 
    res.status(200).render('contact.pug',params)
})

// to use post request install npm.cmd i body-parser
app.post('/contact', (req,res)=>{
    // To declare new vari for collect obj or create new Collection
    const  myData = new Contact(req.body);
    myData.save().then(()=>{
        res.send("This item has been saved in the database")
    }).catch(()=>{
        res.status(400).render("This item has not been saved in the database")
    })
    
    // // 200 for professional web 
    // res.status(200).render('contact.pug',params)
})

// For serving Server
app.listen(port,()=>{
    console.log(`this app started successfully on port ${port}`)
})



// only import components and install express and pug 