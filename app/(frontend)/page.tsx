import { routes } from "@/routes/routes";
import { redirect } from "next/navigation";

export default function HomePage() {
  redirect(routes.dashboard);
}
