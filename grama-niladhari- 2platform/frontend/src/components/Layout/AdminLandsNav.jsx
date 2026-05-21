import React from "react";
import { NavLink } from "react-router-dom";

function AdminLandsNav() {
  return (
    <NavLink to="/admin/lands" className="btn btn-sm btn-ghost gap-1">
      <span>🏞️</span> Land Records
    </NavLink>
  );
}

export default AdminLandsNav;
