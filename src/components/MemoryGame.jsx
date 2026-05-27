import "./MemoryGame.css";
import { shuffle } from "lodash";
import Card from "./Card";
import { useState } from "react";

const MemoryGame = ({ images }) => {
  const [items, setItems] = useState(shuffle([...images, ...images]));
  const [opened, setOpened] = useState([]);

  function handleClick(orderIndex) {
    if (opened.length === 2) return;
    const currentCard = items[orderIndex];
    if (currentCard.status === "active" || currentCard.status === "matched") return;

    const newItems = items.map((item, index) => {
      return orderIndex === index ? { ...item, status: "active" } : item;
    });
    setItems(newItems);

    const newOpened = [...opened, newItems[orderIndex]];
    setOpened(newOpened);

    if (newOpened.length === 2) {
      if (newOpened[0].id === newOpened[1].id) {
        setItems((prev) =>
          prev.map((item) =>
            item.status === "active" ? { ...item, status: "matched" } : item,
          ),
        );
        setOpened([]);
      } else {
        setTimeout(() => {
          setOpened([]);
          setItems((prev) =>
            prev.map((item) =>
              item.status === "active" ? { ...item, status: "" } : item,
            ),
          );
        }, 1000);
      }
    }
  }

  return (
    <div className="grid">
      {items.map((item, index) => (
        <Card key={index} item={item} onClick={() => handleClick(index)} />
      ))}
    </div>
  );
};

export default MemoryGame;
