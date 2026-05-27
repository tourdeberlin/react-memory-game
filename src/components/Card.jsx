const Card = ({ item, onClick }) => {
  const classActive =
    item.status === "active" || item.status === "matched" ? " active" : "";

  return (
    <div className="card" onClick={onClick}>
      <img src={item.src} alt={item} className={"card-img" + classActive} />
    </div>
  );
};

export default Card;
