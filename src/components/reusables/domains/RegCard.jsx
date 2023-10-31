function RegCard(props) {
  return (
    <div class="flex flex-col items-center gap-1">
      <div class="image mb-3">{props?.children}</div>
      <div class="title font-extrabold text-[#3166C2] text-center text-lg">
        {props?.title}
      </div>
      <div class="des text-[#727586] text-xs w-[80%] text-center">
        {props?.des}
      </div>
    </div>
  );
}

export default RegCard;