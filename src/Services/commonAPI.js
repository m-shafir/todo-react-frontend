import axios from "axios";

export const commonAPI = (request, url, body) => {
  const requestConfig = {
    method: request,
    url,
    data: body,
  };
  return axios(requestConfig)
    .then((res) => res)
    .catch((err) => err);
};
