import User from "../model/auth.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  try {
    const { username, email, password, gender } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fields are required!",
        success: false,
      });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(401).json({
        message: "User already registered!",
        success: false,
      });
    }

    const profilePic =
      gender === "male"
        ? `https://avatar.iran.liara.run/public/boy?username=${username}`
        : `https://avatar.iran.liara.run/public/girl?username=${username}`;

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      email,
      password: hashPassword,
      picture: profilePic,
      gender,
    });

    const token = jwt.sign(
      {
        _id: newUser._id,
        email: newUser.email,
      },
      process.env.JWT,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,       // LOCALHOST MUST BE FALSE
      sameSite: "lax",     // BEST for localhost
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: "User Registered Successfully!",
      success: true,
      user: newUser,
      token,
    });

  } catch (error) {
    res.status(500).json({
      message: "Error while creating user",
      success: false,
    });
  }
};


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "All fields are required", success: false });
    }

    const existUser = await User.findOne({ email });
    if (!existUser) {
      return res
        .status(401)
        .json({ message: "User doesn't registered", success: false });
    }

    const isMatch = await bcrypt.compare(password, existUser.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ message: "Wrong email or password", success: false });
    }

    const token = jwt.sign(
      {
        _id: existUser._id,
        email: existUser.email,
      },
      process.env.JWT,
      { expiresIn: "7d" }
    );

    res.cookie("token", token, {
  httpOnly: true,
  secure: false,    // Localhost
  sameSite: "lax",  // Localhost only
  maxAge: 7 * 24 * 60 * 60 * 1000,
});


    res.status(200).json({
      message: "User logged in successfully!",
      success: true,
      user: existUser,
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while logging in user",
      success: false,
    });
  }
};

export const getAllUser = async (req, res) => {
  try {
    const allUser = await User.find({}).populate({
      path: "productId",
      select: ["title", "description", "image"],
    });
    if (!allUser) {
      return res
        .status(404)
        .json({ message: "Failed to get all users", success: false });
    }
    res.status(201).json({
      message: "Get All Users Successfully",
      success: true,
      users: allUser,
    });
  } catch (error) {
    res
      .status(404)
      .json({ message: "Error While getting All User", success: false });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie("token", "");
    res.status(201).json({ message: "Logout Successfully !", success: true });
  } catch (error) {
    res.status(404).json({ message: "Error While Logout ", success: false });
  }
};
