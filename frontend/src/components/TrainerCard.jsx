const TrainerCard = ({
  name,
  specialization,
  available
}) => {
  return (
    <div className="trainer-card">
      <h3>{name}</h3>

      <p>
        Specialization: {specialization}
      </p>

      <p>
        Status:{" "}
        {available
          ? "Available"
          : "Fully Booked"}
      </p>
    </div>
  );
};

export default TrainerCard;