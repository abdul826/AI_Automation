import api from "../api.js";

/* 
yaha 2 point hai
1. hm without try catch k function bnaye
2. else hm error throw kare

done me se koi 1 b approach karenge us se ye hoga ki jb koi error aayegi to jis function se call aaya hai usi function k pass error jayega aur waha catch se proper handle hoga
*/

export const fetchMeApi = async () => {
  try {
    const response = await api.get("/api/auth/me");
    return response.data.user;
  } catch (error) {
    console.log(error);
    throw error; // Important - agar ye nahi use karenge to error mail call tk nahi jayegi aur jo actual error hai wo nahi pta chal payega
  }
};

export const loginApi = async (token) => {
  try{
      const response = await api.post(
      "/api/auth/login",
      {token},
    );
    console.log(response)
    return response.data;
  }catch(error){
    console.log(error);
    throw error; // Important - agar ye nahi use karenge to error mail call tk nahi jayegi aur jo actual error hai wo nahi pta chal payega
  }
};

export const logoutApi = async () => {
  try {
    const response = await api.post("/api/auth/logout");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error; // Important - agar ye nahi use karenge to error mail call tk nahi jayegi aur jo actual error hai wo nahi pta chal payega
  }
};