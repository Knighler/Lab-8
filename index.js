const express=require('express');
const app=express();

app.use(express.json());

const posts=[]

app.get('/posts',(req,res)=>{
    console.log(posts);
    res.send(JSON.stringify(posts));

});

app.get('/posts/:postid/comments',(req,res)=>{
    const comments=posts[req.params.postid].comments;
    console.log(comments);
    res.send(JSON.stringify(comments));


});

app.post('/posts',(req,res)=>{
    const post={
        title:req.body.title,
        content:req.body.content  , 
        comments:req.body.comments
    }
    posts.push(post);
    res.end();
});

app.post('/posts/:postid/comments',(req,res)=>{
    const comment=req.body.comment;
    console.log(comment);
    posts[req.params.postid].comments.push(comment);
    res.end();
});



app.listen(3000,()=>{  

    console.log('Server is running on localhost:3000');

 })







