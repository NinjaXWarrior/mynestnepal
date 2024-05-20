import Link from "next/link";

function MenuItem({ href, menuName, menuDesc, handleClick, children }) {
  return (
    <Link href={href} onClick={handleClick}>
      <button
        type="button"
        class="mr-2 inline-flex w-[90%] h-fit items-center rounded-xl px-5 py-2.5 text-center hover:bg-[#f3f3f3] hover:text-blue-400"
      >
        <div
          type="button"
          class="mr-4 pt-1 inline-flex items-center rounded-lg text-sm font-medium text-white"
        >
          {children}
        </div>
        <div className="flex flex-col items-start justify-start gap-[2px]">
          <div class="text-left">{menuName}</div>
          <div class="text-left text-[12px] text-gray-500">{menuDesc}</div>
        </div>
      </button>
    </Link>
  );
}

export default MenuItem;
