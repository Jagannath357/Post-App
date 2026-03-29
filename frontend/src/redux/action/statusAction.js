export const login = (user) => {
  return {
    type: "LOGIN_USER",
    payload: {
      user: user,
    },
  };
};

export const logout = (user) => {
  return {
    type: "LOGOUT_USER",
    payload: {
      user: user,
    },
  };
};
