// orderStatuses.js - the stages an order goes through, in order.
// The Account page, the order tracker and the admin dashboard all use this list.
export const orderStatuses = ["received", "preparing", "ready", "delivered"];

// The friendly text for a status. For pickup orders, "delivered" reads "Picked up".
export function getStatusLabel(status, orderType) {
  const isPickup = orderType === "pickup";

  const labels = {
    received: "Order received",
    preparing: "Being prepared",
    ready: isPickup ? "Ready for pickup" : "Ready for delivery",
    delivered: isPickup ? "Picked up" : "Delivered",
  };

  return labels[status];
}
