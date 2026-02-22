import express from "express";
import { collectionname, connection } from "./dbconfig.js";
import cors from "cors";
import { ObjectId } from "mongodb";
import cookieParser from "cookie-parser";

import jwt from "jsonwebtoken";

const app = express();
app.use(cookieParser())

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.urlencoded({ extended: true }));

app.use(express.json());

app.post("/add-task", async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionname);
    const result = await collection.insertOne(req.body);

    if (result.acknowledged) {
      res.send({
        message: "Task added successfully",
        success: true,
        results: result,
      });
    } else {
      res.send({
        message: "Failed to add task",
        success: false,
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: err.message });
  }
});
app.get("/", (req, res) => {
  res.send({
    message: "basic api done",
    succes: true,
  });
});
app.get("/tasks", async (req, res) => {
  try {
    
    
    const db = await connection();
    console.log("done" , req.cookies);
    const collection = db.collection(collectionname);
    const result = await collection.find().toArray();

    if (result.length > 0) {
      res.send({
        message: "Task  successfully fetched ",
        success: true,
        results: result,
      });
    } else {
      res.send({
        message: "Failed to add task",
        success: false,
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: err.message });
  }
});

app.delete("/delete/:_id", async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionname);
    const id = req.params._id;

    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    if (result.deletedCount > 0) {
      res.send({
        message: "Task deleted successfully",
        success: true,
      });
    } else {
      res.send({
        message: "Failed to delete task — not found",
        success: false,
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: err.message });
  }
});

app.get("/task/:id", async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionname);
    const id = req.params.id;
    const result = await collection.findOne({ _id: new ObjectId(id) });

    if (result) {
      res.send({
        message: "Task updated successfully",
        success: true,
        data: result,
      });
    } else {
      res.send({
        message: "Failed to upsate task ",
        success: false,
      });
    }
  } catch (error) {
    console.log(error);
  }
});

app.delete("/delete-multiple", async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionname);
    const ids = req.body; // Expecting an array of string IDs

    if (!Array.isArray(ids)) {
      return res
        .status(400)
        .send({ success: false, message: "Invalid request format" });
    }

    const deleteids = ids.map((id) => new ObjectId(id));
    const result = await collection.deleteMany({ _id: { $in: deleteids } });

    if (result.deletedCount > 0) {
      res.send({
        message: "Tasks deleted successfully",
        success: true,
      });
    } else {
      res.send({
        message: "No tasks found to delete",
        success: false,
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).send({ success: false, message: err.message });
  }
});

app.put("/updatetask", async (req, res) => {
  try {
    const db = await connection();
    const collection = db.collection(collectionname);
    const { _id, ...fields } = req.body;
    const update = { $set: fields };

    const result = await collection.updateOne(
      { _id: new ObjectId(_id) },
      update
    );
    if (result.modifiedCount > 0) {
      res.send({
        message: "Tasks updated successfully",
        success: true,
      });
    } else {
      res.send({
        message: "No tasks found to update",
        success: false,
      });
    }
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

app.post("/signup", async (req, res) => {
  try {
    const userdata = req.body;
    if (userdata.name && userdata.email && userdata.password) {
      const db = await connection();
      const collection = db.collection("users");
      const result = await collection.insertOne(userdata);

      if (result) {
        jwt.sign({ userdata }, "Google", (error, token) => {
          console.log(token);
          if (error) return res.send({ success: false });

          
          res.cookie("token", token, {
            httpOnly: true,
            secure: false, 
            sameSite: 'lax',
            path: "/"  
          });
          res.send({
            message: "signup succesfull",
            succes: true,
            token: token,
          });
        });
      } else {
        res.send({
          message: "signup failed",
          succes: false,
        });
      }
    }
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});

app.post("/login", async (req, res) => {
  try {
    const userdata = req.body;
    if (userdata.email && userdata.password) {
      const db = await connection();
      const collection = db.collection("users");
      const result = await collection.findOne({
        email: userdata.email,
        password: userdata.password,
      });

      if (result) {
        jwt.sign({ userdata }, "Google", (error, token) => {
          console.log(token);

          res.send({
            message: "login succesfull",
            succes: true,
            token: token,
          });
        });
      } else {
        res.send({
          message: "login failed",
          succes: false,
        });
      }
    }
  } catch (error) {
    res.status(500).send({ success: false, message: error.message });
  }
});
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
