const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const url = "mongodb://127.0.0.1:27017";

const client = new MongoClient(url);

let complaintsCollection;

async function connectDB() {
    await client.connect();

    console.log("MongoDB Connected");

    const db = client.db("complaintDB");

    complaintsCollection = db.collection("complaints");
}

connectDB();

// POST API
app.post("/complaints", async (req, res) => {
    try {
        const complaint = req.body;

        const result = await complaintsCollection.insertOne(complaint);

        res.json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// GET API
app.get("/complaints", async (req, res) => {
    try {
        const complaints = await complaintsCollection.find().toArray();
        res.json(complaints);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// DELETE API
app.delete("/complaints/:id", async (req, res) => {
  try {
    const id = req.params.id;

    const result = await complaintsCollection.deleteOne({
      _id: new ObjectId(id),
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// PUT API
app.put("/complaints/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updatedComplaint = req.body;

    const result = await complaintsCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          title: updatedComplaint.title,
          description: updatedComplaint.description,
          department: updatedComplaint.department,
          status: updatedComplaint.status,
        },
      }
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/complaints/status/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { status } = req.body;

    const result = await complaintsCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: { status },
      }
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});