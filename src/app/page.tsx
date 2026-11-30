import { redirect } from "next/navigation";
import { currentUser } from "@/server/security";
import { HotelApp } from "@/components/hotel-app";
export const dynamic = "force-dynamic";
export default async function Page() {
  try {
    await currentUser();
  } catch {
    redirect("/login");
  }
  return <HotelApp />;
}
