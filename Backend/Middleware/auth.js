import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
  const { token } = req.headers;

  if (!token) {
    return res.json({ success: false, message: "Not Authorized, Login Again" });
  }

  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    req.body.userId = token_decode.id;
    // if (token_decode.isAdmin) {
        
    //     return res.json({ success: true, redirect: "http://localhost:5173/" });
    // }
    next();
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error: Invalid Token" });
  }
};

export default authMiddleware;
