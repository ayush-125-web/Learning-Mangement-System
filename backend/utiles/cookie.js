import { stringifySetCookie, parseCookie } from "cookie";
import 'dotenv/config'

export const setAuthCookie = (res, token) => {
  const cookieString = stringifySetCookie({
    name: "jwt",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60,
    path: "/",
  });

  res.setHeader("Set-Cookie", cookieString);
};

export const clearAuthCookie = (res) => {
  const cookieString = stringifySetCookie({
    name: "jwt",
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 0,
    path: "/",
  });

  res.setHeader("Set-Cookie", cookieString);
};

export const getAuthCookie = (req) => {
  const cookies = parseCookie(req.headers.cookie || "");
  return cookies.jwt;
};