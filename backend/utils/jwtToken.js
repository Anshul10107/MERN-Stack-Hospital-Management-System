// export const generateToken = (user, message, statusCode, res) => {
//   const token = user.generateJsonWebToken();
//   // Determine the cookie name based on the user's role
//   const cookieName = user.role === 'Admin' ? 'adminToken' : 'patientToken';

//   res
//     .status(statusCode)
//     .cookie(cookieName, token, {
//       expires: new Date(
//         Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
//       ),
//       httpOnly: true,
//     })
//     .json({
//       success: true,
//       message,
//       user,
//       token,
//     });
//   }

// export const generateToken = (user, message, statusCode, res) => {
//   const token = user.generateJsonWebToken();
//   const cookieName = user.role === "Admin" ? "adminToken" : "patientToken";

//   // Convert COOKIE_EXPIRE to number, fallback 7 days
//   const cookieExpireDays = Number(process.env.COOKIE_EXPIRE) || 7;

//   res
//     .status(statusCode)
//     .cookie(cookieName, token, {
//       httpOnly: true,
//       expires: new Date(Date.now() + cookieExpireDays * 24 * 60 * 60 * 1000),
//       sameSite: "None", // optional for cross-domain
//       secure: true,     // required if sameSite: 'None' and using HTTPS
//     })
//     .json({
//       success: true,
//       message,
//       user,
//       token,
//     });
// };

export const generateToken = (user, message, statusCode, res) => {
  const token = user.generateJsonWebToken();
  const cookieName = user.role.toLowerCase() === "admin" ? "adminToken" : "patientToken";

  const cookieExpireDays = Number(process.env.COOKIE_EXPIRE) || 7;
  const isProduction = process.env.NODE_ENV === "production";

  res
    .status(statusCode)
    .cookie(cookieName, token, {
      httpOnly: true,
      maxAge: cookieExpireDays * 24 * 60 * 60 * 1000, // milliseconds
      sameSite: isProduction ? "None" : "lax",       // None for prod, lax locally
      secure: isProduction,                           // true in prod, false locally
    })
    .json({
      success: true,
      message,
      user,
      token, // also send token in JSON for Postman/API testing
    });
};
