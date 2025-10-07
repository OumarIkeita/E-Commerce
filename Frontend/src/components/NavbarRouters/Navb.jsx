import { Link } from "react-router-dom";
export default function NavUl() {
  return (
    <nav>
      <ul>
        <li>
          <Link to={""}>Home</Link>
        </li>
        <li>
          <Link to={"market"}>market</Link>
        </li>
        <li>
          <Link to={"contact"}>contact</Link>
        </li>
      </ul>
    </nav>
  );
}
