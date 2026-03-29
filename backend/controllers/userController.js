// // import { User } from "../models/ChartModel.js";

// // //POST /user
// // export const addUser = async (req, res, next) => {
// //   try{
// //     const {username, password, email} = req.body;
// //     console.log("\n");
// //     console.log(username, password, email);
// //     console.log(username, password, email);
// //     console.log(username, password, email);
// //     console.log("\n");
// //   }
// //   catch(err){
// //     console.error(err);
// //   }
// // }

// // //GET /user
// // export const getUser = async (req, res, next) => {
// //   try {
// //     const data = User.find();

// //     console.log(data);
// //     res.send({data});
// //   } catch (err) {
// //     console.error(err);
// //   }
// // };

// import User from "../models/ChartModel.js";

// export const getUsers = async (req, res) => {
//   try {
//     const users = await User.find(); // ✅ must await
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const getUser = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id); // ✅ not just User.find()
//     if (!user) return res.status(404).json({ message: "User not found" });
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

// export const addUser = async (req, res, next) => {
//   try {
//     const { username, password, email } = req.body;

//     console.log("\n");
//     console.log(username, password, email);
//     console.log("\n");

//     const newuser = new User({ username, password, email });
//     console.log(newuser, "newuser");

//     const data = await newuser.save();
//     console.log(data, "data");

//     res.status(201).json(data);
//   } catch (err) {
//     next(err);
//   }
// };

import User from "../models/userModel.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(201).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    console.log(identifier, password);

    // const userid = req.params.id;
    // console.log(req.params);
    const user = await User.find({
      $or: [{ username: identifier }, { email: identifier }],
      password: password
    });
    console.log(user);
    if (!user || user.length === 0)
      return res.status(404).json({ message: "User not found" });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSingleUser = async (req, res) => {
  try {
    const { id } = req.params;

    console.log(id);

    const user = await User.find({
      $or: [{ username: id }, { email: id }],
    });
    console.log(user);
    if (!user || user.length === 0){
      console.log("\n\nUser not Found\n\n");
      return res.status(404).json({ message: "User not found" });
    }
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addUser = async (req, res, next) => {
  try {
    const { username, password, email } = req.body;

    console.log("\n");
    console.log(username, password, email);
    console.log("\n");

    const newUser = new User({
      id: "24bcsa34",
      username: username,
      password,
      email,
    });

    console.log(newUser, "newUser object before save");

    const data = await newUser.save();
    console.log(data, "data after save");

    res.status(201).json(data);
  } catch (err) {
    console.error("addUser error:", err);
    next(err);
  }
};

export const updateUser = async (req, res) => {
  try {
    const userId = req.params.id;
    const details = req.body;
    console.log(userId, details);
    res.status(201).json({details: details});
  } catch (error) {
    console.log(error)
  }
}