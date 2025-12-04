import React from "react";
import Link from "next/link";

const form = () => {
  return (
    <div>
      <h1>Representatives:</h1>
      <ul className="mt-10">
        <li>
          <Link href="/forms/1">Form 1</Link>
        </li>
        <li>
          <Link href="/forms/2">Form 2</Link>
        </li>
        <li>
          <Link href="/forms/3">Form 3</Link>
        </li>
      </ul>
    </div>
  );
};

export default form;
