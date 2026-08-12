import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => (
  <main className="min-h-screen">
    <h1 className="text-4xl font-bold">Northwind Outfitters</h1>
    <p className="mt-4 text-lg">Small-batch gear for cold mornings and long trails.</p>
    <nav className="mt-8 flex gap-4">
      <Link to="/about">
        <Button>About us</Button>
      </Link>
    </nav>
  </main>
);

export default Index;
