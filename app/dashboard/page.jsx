import DashboardTable from "@/components/DashboardTable";
import data from "@/data/artists.json";

export default function DashboardPage() {
  return (
    <div className="">
      <DashboardTable artists={data} />
    </div>
  );
}
