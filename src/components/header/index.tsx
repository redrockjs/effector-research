import s from "./style.module.css";
import { Link } from "react-router";
import { router } from "../../config/router";

function Header() {
  return (
    <header className={s.Header}>
      <nav className={s.Nav}>
        <ul className={s.NavList}>
          {router.map(({ path, name }) => (
            <Link to={path} key={name}>
              <li className={s.NavItem}>{name}</li>
            </Link>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export { Header };
