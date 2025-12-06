const jwt = require("jsonwebtoken");
const SESSION_tokenSECRET = process.env.SESSION_tokenSECRET || "your-secret-key";
const SESSION_refreshTokenSECRET = process.env.SESSION_refreshTokenSECRET || "your-refresh-secret-key";
console.log("Token Secret:", SESSION_tokenSECRET);

const verifyToken = (req, res, next) => {
  if (req.headers["x-access-token"]) {
    const token = req.headers["x-access-token"];
    jwt.verify(
      token,
      SESSION_tokenSECRET,
      {
        complete: true,
      },
      function (err, decoded) {
        if (err) {
          return res.status(401).send({
            error: true,
            message: "Failed to authenticate the user!",
          });
        } else {
          req.data = {
            userId: decoded.payload?.id,
            userName: decoded.payload?.userName,
            email: decoded.payload?.email,
            isOverAllAdmin: decoded.payload?.isOverAllAdmin,
            isAdmin: decoded.payload?.isAdmin,
            isWeb: decoded.payload?.isWeb,
            roleId: decoded.payload?.roleId,
            projects: decoded.payload?.projectData,
          };
          req.userId = decoded.payload.id;
          req.userName = decoded.payload.userName;
          req.email = decoded.payload.email;
          req.isOverAllAdmin = decoded.payload.isOverAllAdmin;
          req.isAdmin = decoded.payload.isAdmin;
          req.isWeb = decoded.payload?.isWeb;
          req.roleId = decoded.payload?.roleId;
          req.projects = decoded.payload.projectData;
          next();
        }
      }
    );
  } else if (req.headers["x-refresh-token"]) {
    const token = req.headers["x-refresh-token"];
    jwt.verify(
      token,
      SESSION_refreshTokenSECRET,
      {
        complete: true,
      },
      function (err, decoded) {
        if (err) {
          return res.status(401).send({
            error: true,
            message: "Failed to authenticate the user!",
          });
        } else {
          req.data = {
            userId: decoded.payload?.id,
            userName: decoded.payload?.userName,
            email: decoded.payload?.email,
            isOverAllAdmin: decoded.payload?.isOverAllAdmin,
            isAdmin: decoded.payload?.isAdmin,
            isWeb: decoded.payload?.isWeb,
            roleId: decoded.payload?.roleId,
            projects: decoded.payload?.projectData,
          };
          req.userId = decoded.payload.id;
          req.userName = decoded.payload.userName;
          req.email = decoded.payload.email;
          req.isOverAllAdmin = decoded.payload.isOverAllAdmin;
          req.isAdmin = decoded.payload.isAdmin;
          req.isWeb = decoded.payload?.isWeb;
          req.roleId = decoded.payload?.roleId;
          req.projects = decoded.payload.projectData;
          next();
        }
      }
    );
  } else {
    return res.status(401).send({
      error: true,
      message: "No token provided!",
    });
  }
};

const tokenData = (req) => {
  return req.data;
};

module.exports = {
  verifyToken,
  tokenData,
};


