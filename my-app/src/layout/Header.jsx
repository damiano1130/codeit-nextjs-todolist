import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <div className="flex justify-between">
      <span>HOME</span>
      <nav>
        <Link href="todolist">TODOLIST</Link>
        <Link href="new-todo">NEW TODO</Link>
      </nav>
    </div>
  );
};
