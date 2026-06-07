const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const app = express();

const cors = require("cors");

const {
  MongoClient,
  ServerApiVersion,
  ObjectId,
} = require("mongodb");

const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uri = process.env.MONGO_DB_URL;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {

  try {

    await client.connect();

    const db = client.db("hirejob");

    const collection =
      db.collection("jobdetails");

    const applyCollection =
      db.collection("applyNow");

      const updateProfile = db.collection("logoProfile")

    // // add job
    // app.post("/add", async (req, res) => {

    //   const bodyData = req.body;

    //   console.log(bodyData);

    //   const result =
    //     await collection.insertOne(bodyData);

    //   res.send(result);

    // });

    // all jobs
    // app.get("/add", async (req, res) => {

    //   const result =
    //     await collection.find().toArray();

    //   res.send(result);

    // });

    app.post("/add-job",async(req,res)=>{
      const body = req.body;
      const result = await collection.insertOne(body);
      res.send(result)
    })

    app.get("/add-job",async(req,res)=>{
      const result = await collection.find().toArray();
      res.send(result)
    })

    app.delete("/add-job/:id",async(req,res)=>{
      const {id}=  req.params
      const result= await collection.deleteOne({
        _id:new ObjectId(id)
      })
      res.send(result)
    })


  
    app.put("/add-job/:id",async(req,res)=>{
      const {id}= req.params
      const data = req.body;
      const result = await collection.updateOne({
        _id: new ObjectId(id)
      },
      {
        $set:data

      })
      res.send(result)
    })

    
app.post("/Company", async (req, res) => {
  const body = req.body;

  const result = await updateProfile.insertOne(body);

  res.send(result);
});



app.get("/jobs/:id",async(req,res)=>{
  const {id}= await req.params
  const result = await collection.findOne({
    _id: new ObjectId(id)
  })
  res.send(result)
})

    // single job
    app.get("/add/:id", async (req, res) => {

      const { id } = req.params;

      const query = {
        _id: new ObjectId(id),
      };

      const result =
        await collection.findOne(query);

      res.send(result);

    });


    app.post("/apply",async(req,res)=>{
      const body = req.body;
      const result = await applyCollection.insertOne(body);
      res.send(result)
    })

app.get("/apply/:userEmail", async (req, res) => {
  const { userEmail } = req.params;

  const result =
    await applyCollection.find({
      userEmail
    }).toArray()

  res.send(result);
});


    await client
      .db("admin")
      .command({ ping: 1 });

    console.log(
      "MongoDB Connected Successfully"
    );

  } finally {
  }

}

run().catch(console.dir);

app.listen(port, () => {

  console.log(
    `Server running on port ${port}`
  );

});