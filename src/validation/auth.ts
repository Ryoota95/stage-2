export const validateRegister = (email: string, password: string) => {
  if (!email.includes("@")) {
    return "invalid email";
  }

  if (password.length < 6) {
    return "password min 6";
  }

  return null;
};