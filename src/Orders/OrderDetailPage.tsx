import { useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useForm, SubmitHandler } from "react-hook-form";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { IOrder } from "./IOrder";
import { orderAPI } from "./OrderAPI";
import OrderHeader from "./OrderHeader";
import { IOrderItem } from "../orderItems/IOrderItem";
import { orderItemAPI } from "../orderItems/OrderItemAPI";
import { formatCurrency } from "../utility/formatUtilities";
import { useStaffContext } from "../App";

interface ICancelForm {
  cancellationReason: string | undefined;
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "An unexpected error occurred.";
}

function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { staff } = useStaffContext();
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState<IOrder | undefined>(undefined);
  const [isCancelOpen, setIsCancelOpen] = useState(false);
  const [orderItemToDelete, setOrderItemToDelete] = useState<
    IOrderItem | undefined
  >(undefined);
  const normalizedStatus = order?.status?.trim().toUpperCase();
  const isOwnOrder = order?.staffId === staff?.id;
  const canCancel = isOwnOrder || !!staff?.isManager;
  const orderItems = order?.orderItems ?? [];
  const runningTotal = orderItems.reduce(
    (total, item) => total + (item.menuItem?.price ?? 0) * item.quantity,
    0,
  );
  const openCancel = () => setIsCancelOpen(true);
  const closeCancel = () => setIsCancelOpen(false);
  const handleShowDeleteItemModal = (orderItem: IOrderItem) =>
    setOrderItemToDelete(orderItem);
  const handleCloseDeleteItemModal = () => setOrderItemToDelete(undefined);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ICancelForm>({
    defaultValues: async () => ({ cancellationReason: undefined }),
  });

  const loadOrder = async () => {
    setLoading(true);
    try {
      const fetchedOrder = await orderAPI.find(Number(id));
      setOrder(fetchedOrder);
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  async function startPreparing() {
    if (!order?.id) return;

    setLoading(true);
    try {
      await orderAPI.startPreparing(order.id);
      toast.success("Successfully saved.");
      await loadOrder();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function markReady() {
    if (!order?.id) return;

    setLoading(true);
    try {
      await orderAPI.markReady(order.id);
      toast.success("Successfully saved.");
      await loadOrder();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  async function markServed() {
    if (!order?.id) return;

    setLoading(true);
    try {
      await orderAPI.markServed(order.id);
      toast.success("Successfully saved.");
      await loadOrder();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  const saveCancel: SubmitHandler<ICancelForm> = async (form) => {
    if (!order?.id || !form.cancellationReason) return;

    try {
      await orderAPI.cancel(order.id, form.cancellationReason);
      setIsCancelOpen(false);
      toast.success("Successfully saved.");
      await loadOrder();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  async function removeOrderItem() {
    if (!orderItemToDelete?.id) return;

    try {
      await orderItemAPI.delete(orderItemToDelete.id);
      setOrderItemToDelete(undefined);
      toast.success("Successfully deleted.");
      await loadOrder();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  }

  useEffect(() => {
    void loadOrder();
  }, [id]);

  return (
    <section className="content container-fluid mx-5 my-2 py-4">
      <Modal show={isCancelOpen} onHide={closeCancel}>
        <Modal.Header closeButton>
          <Modal.Title>Cancel Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <form onSubmit={handleSubmit(saveCancel)}>
            <div className="mb-3">
              <label className="form-label" htmlFor="cancellationReason">
                Cancellation Reason
              </label>
              <textarea
                {...register("cancellationReason", {
                  required: "Cancellation reason is required",
                })}
                className={`form-control ${errors?.cancellationReason && "is-invalid"}`}
                id="cancellationReason"
                rows={6}
              ></textarea>
              <div className="invalid-feedback">
                {errors?.cancellationReason?.message}
              </div>
            </div>
            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={closeCancel}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Confirm
              </button>
            </div>
          </form>
        </Modal.Body>
      </Modal>
      <Modal show={!!orderItemToDelete} onHide={handleCloseDeleteItemModal}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Order Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to delete this order item?</p>
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-outline-primary"
              onClick={handleCloseDeleteItemModal}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-danger"
              onClick={removeOrderItem}
            >
              Delete
            </button>
          </div>
        </Modal.Body>
      </Modal>
      <div className="d-flex justify-content-between pb-4 mb-4 border-bottom border-2">
        <h2>Order</h2>
        <div className="d-flex justify-content-end gap-2">
          {normalizedStatus === "PLACED" && (
            <>
              <button
                className="btn btn-outline-danger"
                onClick={openCancel}
                disabled={!canCancel}
              >
                Cancel Order
              </button>
              <button className="btn btn-primary" onClick={startPreparing}>
                Start Preparing
              </button>
            </>
          )}
          {normalizedStatus === "PREPARING" && (
            <>
              <button
                className="btn btn-outline-danger"
                onClick={openCancel}
                disabled={!canCancel}
              >
                Cancel Order
              </button>
              <button className="btn btn-primary" onClick={markReady}>
                Mark Ready
              </button>
            </>
          )}
          {normalizedStatus === "READY" && (
            <button className="btn btn-primary" onClick={markServed}>
              Mark Served
            </button>
          )}
          {order?.id && (
            <Link
              to={`/orders/edit/${order.id}`}
              className="btn btn-outline-primary"
              aria-label="Edit order"
            >
              <svg
                className="bi"
                width={16}
                height={16}
                viewBox="0 0 16 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10L3 14l.146-2.854 10-10zM11.207 2 4 9.207V12h2.793L14 4.793 11.207 2z" />
              </svg>
            </Link>
          )}
        </div>
      </div>
      {loading && <p>Loading…</p>}
      {order && <OrderHeader order={order} />}
      {order && (
        <div className="card p-4 mt-5">
          <h5 className="card-title">Order Items</h5>
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th scope="col">Menu Item</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Notes</th>
                  <th scope="col">Amount</th>
                  <th scope="col" />
                </tr>
              </thead>
              <tbody>
                {orderItems.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-body-secondary py-4">
                      No items added yet.
                    </td>
                  </tr>
                )}
                {orderItems.map((orderItem) => (
                  <tr key={orderItem.id}>
                    <td>{orderItem.menuItem?.name}</td>
                    <td>{formatCurrency(orderItem.menuItem?.price ?? 0)}</td>
                    <td>{orderItem.quantity}</td>
                    <td className="text-body-secondary small">
                      {orderItem.notes || "—"}
                    </td>
                    <td>
                      {formatCurrency(
                        (orderItem.menuItem?.price ?? 0) * orderItem.quantity,
                      )}
                    </td>
                    <td>
                      <div className="d-flex gap-2 justify-content-end">
                        <Link
                          to={`/orders/detail/${order.id}/orderitem/edit/${orderItem.id}`}
                          className="btn btn-outline-primary btn-sm"
                          aria-label="Edit order item"
                        >
                          <svg
                            className="bi"
                            width={16}
                            height={16}
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10L3 14l.146-2.854 10-10zM11.207 2 4 9.207V12h2.793L14 4.793 11.207 2z" />
                          </svg>
                        </Link>
                        <button
                          type="button"
                          className="btn btn-outline-danger btn-sm"
                          aria-label="Delete order item"
                          onClick={() => handleShowDeleteItemModal(orderItem)}
                        >
                          <svg
                            className="bi"
                            width={16}
                            height={16}
                            viewBox="0 0 16 16"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5.5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Zm2.5-.5A.5.5 0 0 1 11 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Z" />
                            <path d="M14.5 3a1 1 0 0 1-1 1h-1v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2V4h-1a1 1 0 1 1 0-2h3.086a1 1 0 0 1 .707-.293h3.414a1 1 0 0 1 .707.293H13.5a1 1 0 0 1 1 1Zm-10 1v9a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4h-7Z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td>
                    <Link
                      to={`/orders/detail/${order.id}/orderitem/create`}
                      className="btn btn-outline-primary"
                    >
                      Add Order Item
                    </Link>
                  </td>
                  <td />
                  <td />
                  <td className="text-end fw-semibold">Total</td>
                  <td className="fw-semibold">
                    {formatCurrency(runningTotal)}
                  </td>
                  <td />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

export default OrderDetailPage;
