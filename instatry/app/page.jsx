import { Agentation } from "agentation";

import Homepage from "@/features/homepage/Homepage";

export default function Page() {
  {process.env.NODE_ENV === "development" && <Agentation />}
  return <>
  <Homepage />;
  </>
}

