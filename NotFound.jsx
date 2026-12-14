import { Link } from "react-router-dom";
import { Button, Card } from "../components/ui";

export default function NotFound() {
  return <div className="not-found-wrap"><Card className="empty-state not-found"><p className="eyebrow">404 · PAGE NOT FOUND</p><h1>Looks like this page<br />is off the map.</h1><p>The page you are looking for may have moved or does not exist.</p><Link to="/"><Button>Back to home</Button></Link></Card></div>;
}
