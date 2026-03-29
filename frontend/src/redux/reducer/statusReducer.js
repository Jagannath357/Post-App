import user from "../../services/api";

const initialState = {
  status: "logged-out",
  user: ""
};

export const statusReducer = (state = initialState, action) => {
  if (action.type === "LOGIN_USER") {
    console.log("User logged-out");
    console.log(action.payload);
    return {
        status: "logged-in",
        user: action.payload.user
    };
  } else if (action.type === "LOGOUT_USER") {
    console.log("User logged-out");
    console.log(action.payload);
    return {
      status: "logged-out",
      user: action.payload.user,
    };
  } else {
    return state;
  }
};
