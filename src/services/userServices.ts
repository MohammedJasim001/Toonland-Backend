import User from "../models/UserModels";

export const registerUser = async ({
  userName,
  email,
  password,
}: {
  userName: string;
  email: string;
  password: string;
}) => {
  const user = await User.create({ userName, email, password });
  return user;
};
