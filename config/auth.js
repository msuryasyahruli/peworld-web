import fetch, { BASE_URL } from "./fetch";
import { setStorage } from "./storage";
import Toast from "./toast";

export const loginUser = async (payload) => {
  const url = BASE_URL + "/auth/login";
  try {
    const { data } = await fetch.post(url, payload);
    if (data.statusCode === 201) {
      Toast.fire({
        icon: "success",
        title: data.message,
      });
      setStorage(data.data);
    } else {
      Toast.fire({
        icon: "warning",
        title: data.message,
      });
    }
    return data;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: "Oops...",
      text: "Server error!",
    });
    throw error;
  }
};

export const registerUser = async (payload) => {
  const url = BASE_URL + "/auth/register";
  try {
    const { data } = await fetch.post(url, payload);
    if (data.statusCode === 201) {
      Toast.fire({
        icon: "success",
        title: data.message,
      });
      const user = Array.isArray(data.data) ? data.data[0] : data.data;
      if (!user) {
        throw new Error("Registration succeeded without returning a user");
      }
      setStorage(user);
    } else {
      Toast.fire({
        icon: "warning",
        title: data.message,
      });
    }
    return data;
  } catch (error) {
    Toast.fire({
      icon: "error",
      title: "Oops...",
      text: "Server error!",
    });
    throw error;
  }
};
