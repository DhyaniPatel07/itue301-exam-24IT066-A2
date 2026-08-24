import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const MyBookingsPage = () => {
  const { token } = useAuth();

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/v1/bookings/my",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        setBookings(data.bookings || []);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [token]);

  if (loading) {
    return <h2>Loading bookings...</h2>;
  }

  return (
    <div className="page">
      <h1>My Bookings</h1>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div key={booking._id}>
            <h3>{booking.className}</h3>

            <p>
              Trainer:{" "}
              {booking.trainerId?.name}
            </p>

            <p>
              Specialization:{" "}
              {booking.trainerId
                ?.specialization}
            </p>

            <p>
              Date:{" "}
              {new Date(
                booking.date
              ).toLocaleDateString()}
            </p>

            <p>
              Time: {booking.timeSlot}
            </p>

            <p>
              Status: {booking.status}
            </p>

            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default MyBookingsPage;