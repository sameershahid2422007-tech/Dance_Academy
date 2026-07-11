const express = require("express")
const app = express();
const path = require('path');
const port = 8000;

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

// For serving Server
app.listen(port,()=>{
    console.log(`this app started successfully on port ${port}`)
})



// only import components and install express and pug 