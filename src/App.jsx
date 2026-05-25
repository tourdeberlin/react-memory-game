import "./App.css";
import MemoryGame from "./components/MemoryGame";
import image1 from "./assets/photo-1.jpg";
import image2 from "./assets/photo-2.jpg";
import image3 from "./assets/photo-3.jpg";
import image4 from "./assets/photo-4.jpg";
import image5 from "./assets/photo-5.jpg";
import image6 from "./assets/photo-6.jpg";

const imagesList = [
  { id: 1, src: image1, status: ''},
  { id: 2, src: image2, status: '' },
  { id: 3, src: image3, status: '' },
  { id: 4, src: image4, status: '' },
  { id: 5, src: image5, status: '' },
  { id: 6, src: image6, status: '' },

];

function App() {
  return (
    <div className="app">
      <h1>Memory Game</h1>
      <MemoryGame images={imagesList} />
    </div>
  );
}

export default App;
