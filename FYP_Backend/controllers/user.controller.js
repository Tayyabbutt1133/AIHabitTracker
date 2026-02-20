import { StatusCodes } from 'http-status-codes'
import { prisma } from '../utils/prisma.js'
import { sanitizeEmail, isValidEmail } from '../utils/validation.js';


export async function signup(req, res) {

  const { name, email, password } = req.body;
  console.log(name, email, password);
  if (!name || !email || !password) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      message: "You missed something very Important !"
    })
  }

  await prisma.user.create({
    data: {
      name,
      email,
      password
    }
  })

  return res.status(StatusCodes.OK).json({
    message: "We Recieved user information successfully !"
  })
}



export async function login(req, res) {
  try {
    const { email, password } = req.body;
    console.log(email, password);

    if (!email || !password) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "You missed something. Try again!",
      });
    }
    const user = await prisma.user.findUnique({
      where: { email },
    });
    console.log("Response from database : ", user);

    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "User not found",
      });
    }

    if (user.password !== password) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        message: "Invalid email or password",
      });
    }
    return res.status(StatusCodes.OK).json({
      message: "Login successful",
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Something went wrong",
    });
  }
}


export async function changePassword(req, res) {
  try {
    const { email, oldPassword, newPassword } = req.body;

    if (!email || !oldPassword || !newPassword) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        message: "You missed something. Try again!",
      });
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return res.status(StatusCodes.NOT_FOUND).json({
        message: "User not found",
      });
    }

    if (user.password !== oldPassword) {
      return res.status(StatusCodes.UNAUTHORIZED).json({
        message: "Old password is incorrect",
      });
    }

    await prisma.user.update({
      where: { email },
      data: { password: newPassword },
    });

    return res.status(StatusCodes.OK).json({
      message: "Password changed successfully!",
    });

  } catch (error) {
    console.error("Password change error:", error);
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      message: "Something went wrong",
    });
  }
}



export async function verifyEmail(req, res) {
  try {
    const { email } = req.body;
    console.log(email)
    if (!email) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Email is required"
      });
    }
    const sanitizedEmail = sanitizeEmail(email);
    if (!isValidEmail(sanitizedEmail)) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Invalid email format"
      });
    }
    if (sanitizedEmail.length > 254) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "Email address is too long"
      });
    }
    const dbResponse = await prisma.user.findUnique({
      where: {
        email: sanitizedEmail
      },
      select: {
        id: true,
        email: true
      }
    });
    if (!dbResponse) {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "No account found with this email address"
      });
    }

    return res.status(StatusCodes.OK).json({
      success: true,
      message: "Email found! You can proceed to reset your password",
      data: {
        email: dbResponse.email
      }
    });

  } catch (error) {
    console.error("Error in verifyEmail:", error);

    // Handle specific Prisma errors
    if (error.code === 'P2025') {
      return res.status(StatusCodes.BAD_REQUEST).json({
        success: false,
        message: "User not found"
      });
    }
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      success: false,
      message: "An error occurred while verifying email. Please try again later."
    });
  }
}


