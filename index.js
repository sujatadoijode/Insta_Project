const express = require("express");
const app = express();
const port = 8080;

const path = require("path");

const { v4: uuidv4 } = require('uuid');

const methodOverride = require("method-override");

app.set("view engine" , "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({extended: true}));
app.use(express.static(path.join(__dirname, "public")));
app.use(methodOverride("_method"));

let posts = [
    {
        id: uuidv4(),
        username: "john_doe",
        imageurl: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5zdGFncmFtJTIwcG9zdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        caption: "Hardwork and perseverance is key to success."
    },

    {
        id: uuidv4(),
        username: "alexander_smith",
        imageurl: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5zdGFncmFtJTIwcG9zdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        caption: "I love coding.",
    },

    {
        id: uuidv4(),
        username: "sophia_williams",
        imageurl: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aW5zdGFncmFtJTIwcG9zdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
        caption: "Learn, laugh and lead.",
    }
]

//home page
app.get("/", (req, res) => {
    res.render("home.ejs");
});

//posts page
app.get("/posts", (req,res) => {
    res.render("index.ejs", { posts });
});

//Create new Post
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

//creating new post
app.post("/posts" , (req, res) => {
    let {username, imageurl, caption} = req.body;
    let id= uuidv4();
    posts.push({ id, imageurl, username, caption });
    res.redirect("/posts");
});

//Show Post in Detail
app.get("/posts/:id" , (req, res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    console.log(post);
    res.render("show.ejs", { post });
});


//edit posts
app.patch("/posts/:id" , (req , res) => {
    let { id } = req.params;
    let newcaption = req.body.caption;
    let post = posts.find((p) => id === p.id);
    post.caption = newcaption;
    console.log(post);
    res.redirect("/posts");
});

//display edites post
app.get("/posts/:id/edit" , (req , res) => {
    let { id } = req.params; 
    let post = posts.find((p) => id === p.id);  
    res.render("edit.ejs", {post});
});

//delete post
app.delete("/posts/:id" , (req,res) => {
    let { id } = req.params; 
    posts = posts.filter((p) => id !== p.id); 
    res.redirect("/posts");
});


app.listen(port, () => {
    console.log("listening on port 8080");
});