import { IOrder } from "./IOrder";
import { BASE_URL, checkStatus, parseJSON } from "../utility/fetchUtilities";

const url = `${BASE_URL}/orders`;

export const orderAPI = {
  list(status?: string): Promise<IOrder[]> {
    const query = status ? `?status=${status}` : "";
    return fetch(`${url}${query}`).then(checkStatus).then(parseJSON);
  },
  post(order: IOrder): Promise<IOrder> {
    return fetch(url, {
      method: "POST",
      body: JSON.stringify(order),
      headers: { "Content-Type": "application/json" },
    })
      .then(checkStatus)
      .then(parseJSON);
  },
  put(order: IOrder): Promise<IOrder> {
    return fetch(`${url}/${order.id}`, {
      method: "PUT",
      body: JSON.stringify(order),
      headers: { "Content-Type": "application/json" },
    })
      .then(checkStatus)
      .then(parseJSON);
  },
  delete(id: number) {
    return fetch(`${url}/${id}`, { method: "DELETE" }).then(checkStatus);
  },
  find(id: number): Promise<IOrder> {
    return fetch(`${url}/${id}`).then(checkStatus).then(parseJSON);
  },
  startPreparing(id: number) {
    return fetch(`${url}/${id}/startpreparing`, { method: "PUT" }).then(
      checkStatus,
    );
  },
  markReady(id: number) {
    return fetch(`${url}/${id}/markready`, { method: "PUT" }).then(checkStatus);
  },
  markServed(id: number) {
    return fetch(`${url}/${id}/markserved`, { method: "PUT" }).then(
      checkStatus,
    );
  },
  cancel(id: number, cancellationReason: string) {
    return fetch(`${url}/${id}/cancel`, {
      method: "PUT",
      body: JSON.stringify(cancellationReason),
      headers: { "Content-Type": "application/json" },
    }).then(checkStatus);
  },
};
