import { HirePage } from "@/components/templates/HirePage";
import { hireMetadata } from "@/data/hire";

export const metadata = hireMetadata("en");

export default function Page() {
  return <HirePage lang="en" />;
}
