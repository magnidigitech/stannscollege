import { getMandatoryDisclosures } from "@/lib/sanity";
import MandatoryDisclosuresClient from "./MandatoryDisclosuresClient";

export const dynamic = "force-dynamic";

export default async function MandatoryDisclosuresPage() {
  const initialData = await getMandatoryDisclosures();
  return <MandatoryDisclosuresClient initialData={initialData} />;
}
