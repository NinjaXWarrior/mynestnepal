const currentDate = new Date();

const dateAfter1Month = new Date(
  currentDate.getFullYear(),
  currentDate.getMonth() + 1,
  currentDate.getDate()
);

const dateAfter6Months = new Date(
  currentDate.getFullYear(),
  currentDate.getMonth() + 6,
  currentDate.getDate()
);

const dateAfter1Year = new Date(
  currentDate.getFullYear() + 1,
  currentDate.getMonth(),
  currentDate.getDate()
);

const dateAfter2Years = new Date(
  currentDate.getFullYear() + 2,
  currentDate.getMonth(),
  currentDate.getDate()
);

const dateAfter3Years = new Date(
  currentDate.getFullYear() + 3,
  currentDate.getMonth(),
  currentDate.getDate()
);

const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export {
  currentDate,
  dateAfter1Month,
  dateAfter6Months,
  dateAfter1Year,
  dateAfter2Years,
  dateAfter3Years,
  months,
};
