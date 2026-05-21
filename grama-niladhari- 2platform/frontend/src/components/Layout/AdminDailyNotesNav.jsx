import React from "react";
import { NavLink } from "react-router-dom";

function AdminDailyNotesNav() {
  return (
    <NavLink to="/admin/daily-notes" className="btn btn-sm btn-ghost gap-1">
      <span>📝</span> Daily Notes
    </NavLink>
  );
}

export default AdminDailyNotesNav;
