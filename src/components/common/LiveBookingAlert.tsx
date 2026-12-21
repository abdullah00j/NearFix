import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCurrentUser } from "@/context/UserContext";
import {
  observeBookingAlerts,
  type BookingRole,
} from "@/data/BOOKING/BookingServices";

export default function LiveBookingAlert() {
  const { role, currentUser } = useCurrentUser();
  const navigate = useNavigate();
  const userRole: BookingRole | undefined = role?.includes("PROVIDER")
    ? "PROVIDER"
    : role?.includes("CUSTOMER")
      ? "CUSTOMER"
      : undefined;

  useEffect(() => {
    if (!userRole || !currentUser?.id) return;
    const subscription = observeBookingAlerts(
      userRole,
      currentUser.id,
      (message) => {
        toast.info(message, {
          autoClose: 7000,
          onClick: () => navigate("/bookings"),
        });
      },
    );
    return () => subscription.unsubscribe();
  }, [currentUser?.id, navigate, userRole]);

  return null;
}
