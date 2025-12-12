export const truncate = (str: string, length: number) => {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
};

export const getInitialsName = (fullname: string): string => {
  if (!fullname) return "";
  if (!fullname.trim()) return "";
  const names = fullname.trim().split(" ");
  if (names.length >= 2) {
    return (names[0][0] + names[names.length - 1][0]).toUpperCase();
  }
  return names[0][0].toUpperCase();
};

export const getLoginErrorMsg = (error: any): string => {
  if (error.response) {
    const statusCode = error.response.status;

    if (statusCode === 401)
      return "Invalid email or password. Please try again.";
    if (statusCode === 404) return "Your account not found.";
    if (statusCode >= 500) return "Server error. Please try again later.";
  } else if (error.message) {
    return error.message;
  }
  return error.message || "Something went wrong. Please try again.";
};

export const getRegisterErrorMsg = (error: any): string => {
  if (error.response) {
    const statusCode = error.response.status;

    if (statusCode === 400) return "Please fill in all required fields.";
    if (statusCode === 409) return "Email already exists.";
    if (statusCode >= 500) return "Server error. Please try again later.";
  } else if (error.message) {
    return error.message;
  }
  return error.message || "Something went wrong. Please try again.";
};
