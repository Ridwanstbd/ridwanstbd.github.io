import { HirePage } from "@/components/templates/HirePage";
import { hireMetadata } from "@/data/hire";

export const metadata = hireMetadata("id");

export default function Page() {
  return <HirePage lang="id" />;
}
