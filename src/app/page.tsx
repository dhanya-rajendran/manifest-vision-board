import RandomQuote from "./components/RandomQuote";

export default function Home() {
  return (
    <section>
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <p className="mt-2 text-gray-600">
        Choose a section from the left sidebar to navigate: Task, Gratitude
        Journal, Vision Board, 369 Method, or Timer.
      </p>
      <RandomQuote />
    </section>
  );
}
