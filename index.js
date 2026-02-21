const express = require("express");
const cors = require("cors")
const app = express();

const port = process.env.PORT || 5000;
app.use(cors());

app.use(express.json())

const userd = [
  {
    id:1,name:"hamza",email:"asdf@c.om"
  },{
    id:2,name:"hamzasdfa",email:"asasfcf@c.om"
  },{
    id:3,name:"hamzfvcaa",email:"asdasfdcf@c.om"
  },{
    id:4,name:"hamzafvcaa",email:"hamzafvcaa@c.om"
  },{
    id:5,name:"hamzafvcaa",email:"hamzafvcaa@c.om"
  }
]


const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://md9407510_db_user:sl6rDHZYTLRHbwtT@cluster0.k7qnb1h.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const database = client.db("ReacpAll");
    const usersCollection = database.collection("users");

    app.post("/users",async(req,res)=>{
      const newUser = req.body;
      // ekhane await use korar karon holo jate data ta database e save hoye jay tar pori response send kora hoy
      const result = await usersCollection.insertOne(newUser);
      console.log(result)
      res.send(result) 
    })

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close(); 
  }
}
run().catch(console.dir);


app.get("/",(req,res)=>{
    res.send("my first node api is running")
})

app.get("/users", (req, res) => {
  res.send(userd)
  // console.log(userd)
})

app.post("/users",(req,res)=>{
  const newUser = req.body;
  newUser.id = userd.length + 1;
  userd.push(newUser);
  res.send(newUser);
  //eta use korar karon holo jate server e data ta dekha jay
  console.log("your ami is " ,newUser)
    
})
console.log(userd)

app.listen(port,()=>{
    console.log(`Your server is runing on port is ${5000}`)
})
// console.log(user)
