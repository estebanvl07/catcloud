import { redirect } from "next/navigation";

export default function RegisterSuccessPage() {
  redirect("/login");
}
