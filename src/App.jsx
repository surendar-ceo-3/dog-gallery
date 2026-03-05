import { dogData } from "./data";
import DogCard from "./components/DogCard";

function App() {
  return (
    <div className="min-h-screen bg-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {dogData.map((dog) => (
            <DogCard
              key={dog.id}
              title={dog.title}
              description={dog.description}
              image={dog.image}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;