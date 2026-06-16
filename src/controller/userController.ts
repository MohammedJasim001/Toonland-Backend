import catchAsync from "../utils/catchAsync";
import * as userService from "../services/userServices";

export const registerUser = catchAsync(async (req, res) => {
  const { userName, email, password } = req.body;
  const user = await userService.registerUser({ userName, email, password });
  res.status(201).json({
    status: "success",
    message: "User registered successfully",
    data: {
      user,
    },
  });
});
