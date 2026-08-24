import { useEffect, useState } from "react";
import TrainerCard from "../components/TrainerCard";
import { useAuth } from "../context/AuthContext";

const ClassesPage = () => {
  const { token } = useAuth();

  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [selectedTrainer, setSelectedTrainer] =
    useState("");

  const [className, setClassName] =
    useState("");

  const [date, setDate] =
    useState("");

  const [timeSlot, setTimeSlot] =
    useState("");

  /* Fetch trainers */

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          "http://localhost:5000/api/v1/trainers"
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setTrainers(data.trainers);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTrainers();
  }, []);

  /* Search/filter */

  const filteredTrainers = trainers.filter(
    (trainer) =>
      trainer.specialization
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  /* Create booking */

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/v1/bookings",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify({
            trainerId: selectedTrainer,
            className,
            date,
            timeSlot
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Booking created successfully");

      setSelectedTrainer("");
      setClassName("");
      setDate("");
      setTimeSlot("");
    } catch (error) {
      alert("Booking failed");
    }
  };

  return (
    <div className="page">

      <h1>FitZone Classes</h1>

      <input
        type="text"
        placeholder="Search specialization"
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {loading && (
        <p>Loading trainers...</p>
      )}

      {error && (
        <p>Error: {error}</p>
      )}

      {!loading &&
        !error &&
        filteredTrainers.map((trainer) => (
          <TrainerCard
            key={trainer._id}
            name={trainer.name}
            specialization={
              trainer.specialization
            }
            available={trainer.available}
          />
        ))}

      <hr />

      <h2>Book a Class</h2>

      <form onSubmit={handleBooking}>

        <select
          value={selectedTrainer}
          onChange={(e) =>
            setSelectedTrainer(e.target.value)
          }
          required
        >
          <option value="">
            Select Trainer
          </option>

          {trainers.map((trainer) => (
            <option
              key={trainer._id}
              value={trainer._id}
            >
              {trainer.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Class Name"
          value={className}
          onChange={(e) =>
            setClassName(e.target.value)
          }
          required
        />

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
          required
        />

        <select
          value={timeSlot}
          onChange={(e) =>
            setTimeSlot(e.target.value)
          }
          required
        >
          <option value="">
            Select Time
          </option>

          <option value="08:00-09:00">
            08:00-09:00
          </option>

          <option value="10:00-11:00">
            10:00-11:00
          </option>

          <option value="17:00-18:00">
            17:00-18:00
          </option>
        </select>

        <button type="submit">
          Book Class
        </button>

      </form>

    </div>
  );
};

export default ClassesPage;