const express=require('express');

const app=express();

const PORT=8000;
app.get('/', (req, res) => {
    res.send('Server is running!');
});

app.listen(PORT,()=>{
    console.log(`serever is running on ${PORT}`);
});
