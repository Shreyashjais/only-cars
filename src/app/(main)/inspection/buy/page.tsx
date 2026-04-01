import InspectionClient from "@/components/inspection/inspectionClient";
import InspectionInitializer from "@/components/inspection/inspectionInitializer";

export default function Page() {
  return (
    <>
      <InspectionInitializer />
      <InspectionClient />
    </>
  );
}
