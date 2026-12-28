import { links } from "../data/links.ts";
import "./Ribbon.css";

function Ribbon() {
  return (
    <a className="ribbon" href={links.resume} target="_blank" rel="noreferrer">
      <span className="ribbon__cloth">Resume</span>
    </a>
  );
}

export default Ribbon;
