import type { FC } from "react";
import Ad from "./ad";
import List from "./list";
import Hero from "./hero";

const Home: FC = () => {
  return (
    <div>
      <Hero />

      <Ad />

      <List />
    </div>
  );
};

export default Home;
