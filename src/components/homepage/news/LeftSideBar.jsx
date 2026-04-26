import Link from "next/link";
import React from "react";

const LeftSideBar = ({ categories , activeId }) => {
  return (
    <>
      <ul className="flex flex-col gap-3 w-full ">
        <h2 className="font-bold text-xl leading-8">All Caterogy</h2>
        {categories.map((category) => (
          <li
            className={`text-[#9F9F9F] rounded-md font-medium text-center text-xl w-full ${Number(activeId) == Number(category.category_id) && "bg-amber-400 text-3xl text-black    "} `}
            key={category.category_id}
          >
            <Link className="block bg-green-500 text-black p-2 " href={`/category/${category.category_id}`}>{category.category_name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default LeftSideBar;
