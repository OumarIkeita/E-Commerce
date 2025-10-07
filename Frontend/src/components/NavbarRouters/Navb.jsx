import { Link } from "react-router-dom";
import '../Css/nav.css'
export default function NavUl() {
  return (
    <nav>
      <ul>
        <li>
          <Link to={""}>Home</Link>
        </li>
        <li>
          <Link to={"new"}>New</Link>
        </li>
        <li>
          <Link to={"women"}>Women</Link>
        </li>
        <li>
          <Link to={"men"}>Men</Link>
        </li>
        <li>
          <Link to={"kids"}>Kids</Link>
        </li>
        <li>
          <Link to={"brands"}>Brands</Link>
        </li>
        <li>
          <Link to={"Gifts"}>Gifts</Link>
        </li>
        <li>
          <Link to={"contact"}>Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
