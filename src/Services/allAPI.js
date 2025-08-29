import { commonAPI } from "./commonAPI";
import { serviceURL } from "./serviceURL";

export const createTodo = async (body) => {
  return await commonAPI("POST", `${serviceURL}/todo`, body);
};

export const getTodos = async () => {
  return await commonAPI("GET", `${serviceURL}/todo`);
};

export const deleteTodo = async (id) => {
  return await commonAPI("DELETE", `${serviceURL}/todo/${id}`);
};

export const updateTodo = async (id, body) => {
  return await commonAPI("PUT", `${serviceURL}/todo/${id}`, body);
};