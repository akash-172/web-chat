export const getFormattedTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  const hour = date.getHours();
  const minute = date.getMinutes();

  return `${hour.toString().padStart(2, "0")}:${minute
    .toString()
    .padStart(2, "0")}`;
};
