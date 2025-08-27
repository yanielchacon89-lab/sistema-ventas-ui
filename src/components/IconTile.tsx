import { NavLink } from "react-router-dom";
import type { ReactNode } from "react";

type Props = { to:string; title:string; subtitle?:string; icon:ReactNode; };

export default function IconTile({to,title,subtitle="",icon}:Props){
  return (
    <NavLink to={to} className="sv-card">
      <div className="sv-icon">{icon}</div>
      <div className="sv-text">
        {subtitle && <span className="sv-subtitle">{subtitle}</span>}
        <h3 className="sv-title">{title}</h3>
      </div>
    </NavLink>
  );
}