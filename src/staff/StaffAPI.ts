import { IStaff } from "./IStaff";
import { BASE_URL, checkStatus, parseJSON } from "../utility/fetchUtilities";

const url = `${BASE_URL}/staff`;

export const staffAPI = {
  list(): Promise<IStaff[]> {
    return fetch(url).then(checkStatus).then(parseJSON);
  },

  find(id: number): Promise<IStaff> {
    return fetch(`${url}/${id}`).then(checkStatus).then(parseJSON);
  },

  post(staff: IStaff): Promise<IStaff> {
    return fetch(url, {
      method: "POST",
      body: JSON.stringify(staff),
      headers: { "Content-Type": "application/json" },
    })
      .then(checkStatus)
      .then(parseJSON);
  },

  put(staff: IStaff): Promise<IStaff> {
    return fetch(`${url}/${staff.id}`, {
      method: "PUT",
      body: JSON.stringify(staff),
      headers: { "Content-Type": "application/json" },
    })
      .then(checkStatus)
      .then(parseJSON);
  },

  delete(id: number): Promise<Response> {
    return fetch(`${url}/${id}`, {
      method: "DELETE",
    }).then(checkStatus);
  },

  findByAccount(username: string, password: string): Promise<IStaff> {
    return fetch(`${url}/login`, {
      method: "POST",
      body: JSON.stringify({ username, password }),
      headers: { "Content-Type": "application/json" },
    })
      .then(checkStatus)
      .then(parseJSON);
  },
};
