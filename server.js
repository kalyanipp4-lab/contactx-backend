const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Contact =
  require("./models/ContactTemp");

const User =
  require("./models/UserTemp");

const Admin =
  require("./models/AdminTemp");

const app = express();

app.use(cors());

app.use(express.json());

/* ================= MONGODB CONNECTION ================= */

mongoose.connect(
  "mongodb://contactx_user:ContactX123@ac-ftsrkq0-shard-00-00.qlbl8vy.mongodb.net:27017,ac-ftsrkq0-shard-00-01.qlbl8vy.mongodb.net:27017,ac-ftsrkq0-shard-00-02.qlbl8vy.mongodb.net:27017/?ssl=true&replicaSet=atlas-rlt9ld-shard-0&authSource=admin&appName=Cluster0"
)

.then(() => {

  console.log("MongoDB Connected");

})

.catch((err) => {

  console.log(
    "MongoDB Error:",
    err
  );

});

/* ================= HOME ROUTE ================= */

app.get("/", (req, res) => {

  res.send(
    "ContactX Backend Running"
  );

});

/* ================= CONTACT API ================= */

/* ADD CONTACT */

app.post("/api/contacts", async (req, res) => {

  try {

    const contact =
      new Contact(req.body);

    await contact.save();

    res.status(201).json(contact);

  } catch (error) {

    res.status(400).json({
      error: error.message,
    });

  }

});

/* GET CONTACTS */

app.get("/api/contacts", async (req, res) => {

  try {

    const userEmail =
      req.query.userEmail;

    let contacts;

    if (userEmail) {

      contacts =
        await Contact.find({
          userEmail,
        });

    } else {

      contacts =
        await Contact.find();

    }

    res.json(contacts);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

/* UPDATE CONTACT */

app.put("/api/contacts/:id", async (req, res) => {

  try {

    const updatedContact =
      await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedContact);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

/* DELETE CONTACT */

app.delete("/api/contacts/:id", async (req, res) => {

  try {

    await Contact.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Contact Deleted",
    });

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }

});

/* ================= USER SIGNUP API ================= */

app.post("/api/signup", async (req, res) => {

  try {

    const {
      username,
      email,
      password,
    } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message:
          "User already exists",
      });

    }

    const newUser =
      new User({
        username,
        email,
        password,
      });

    await newUser.save();

    res.status(201).json({

      message:
        "Signup successful",

      user: newUser,

    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

});

/* ================= USER LOGIN API ================= */

app.post("/api/login", async (req, res) => {

  try {

    const {
      email,
      password,
    } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message:
          "User not found",
      });

    }

    if (
      user.password !== password
    ) {

      return res.status(400).json({
        message:
          "Invalid password",
      });

    }

    res.status(200).json({

      message:
        "Login successful",

      user,

    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

});

/* ================= GET USERS ================= */

app.get("/api/users", async (req, res) => {

  try {

    const users =
      await User.find();

    res.json(users);

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

});

/* ================= DELETE USER ================= */

app.delete("/api/users/:id", async (req, res) => {

  try {

    await User.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "User deleted",
    });

  } catch (error) {

    res.status(500).json({
      message:
        error.message,
    });

  }

});

/* ================= ADMIN SIGNUP API ================= */

app.post(
  "/api/admin/signup",
  async (req, res) => {

    try {

      const {
        username,
        email,
        password,
      } = req.body;

      const existingAdmin =
        await Admin.findOne({
          email,
        });

      if (existingAdmin) {

        return res.status(400).json({
          message:
            "Admin already exists",
        });

      }

      const newAdmin =
        new Admin({
          username,
          email,
          password,
        });

      await newAdmin.save();

      res.status(201).json({

        message:
          "Admin signup successful",

        admin: newAdmin,

      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  }
);

/* ================= ADMIN LOGIN API ================= */

app.post(
  "/api/admin/login",
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      const admin =
        await Admin.findOne({
          email,
        });

      if (!admin) {

        return res.status(400).json({
          message:
            "Admin not found",
        });

      }

      if (
        admin.password !== password
      ) {

        return res.status(400).json({
          message:
            "Invalid password",
        });

      }

      res.status(200).json({

        message:
          "Admin login successful",

        admin,

      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  }
);

/* ================= GET ADMINS ================= */

app.get(
  "/api/admins",
  async (req, res) => {

    try {

      const admins =
        await Admin.find();

      res.json(admins);

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  }
);

/* ================= DELETE ADMIN ================= */

app.delete(
  "/api/admins/:id",
  async (req, res) => {

    try {

      await Admin.findByIdAndDelete(
        req.params.id
      );

      res.json({
        message:
          "Admin deleted",
      });

    } catch (error) {

      res.status(500).json({
        message:
          error.message,
      });

    }

  }
);

/* ================= CREATE DEFAULT ADMIN ================= */

app.get("/create-admin", async (req, res) => {

  try {

    const existingAdmin =
      await Admin.findOne({
        email:
          "admin@contactx.com",
      });

    if (existingAdmin) {

      return res.send(
        "Admin already exists"
      );

    }

    const admin = new Admin({

      username: "admin",

      email:
        "admin@contactx.com",

      password: "1234",

    });

    await admin.save();

    res.send("Admin Created");

  } catch (error) {

    res.send(error.message);

  }

});

/* ================= SERVER ================= */

const PORT = 5000;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});