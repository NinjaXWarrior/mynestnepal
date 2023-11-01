import Link from "next/link";
import React from "react";

function Employee(props) {
  return (
    <Link href={props.Linkedin}>
      <div
        class="h-[300px] w-[230px] bg-cover bg-center group"
        style={{ backgroundImage: `url(${props.Picture})` }}
      >
        <div class="group-hover:opacity-0 w-full h-full bg-blue-600/25 grid place-content-center transition duration-1000 ease">
          <h2 class="text-2xl font-light">{props.Name}</h2>
          <p class="font-extralight mt-2">{props.Position}</p>
        </div>
      </div>
    </Link>
  );
}

export default Employee;
