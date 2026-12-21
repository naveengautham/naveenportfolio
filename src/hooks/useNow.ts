import { useState } from "react";

/** The current date, fixed for the lifetime of the component so renders stay consistent. */
export function useNow(): Date {
  const [now] = useState(() => new Date());
  return now;
}
