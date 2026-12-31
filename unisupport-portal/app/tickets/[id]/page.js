// import { Suspense } from "react";
// import TicketDetailClient from "@/components/TicketDetailClient";

// async function TicketDetailLoader({ params }) {
//   const { id } = await params;
//   return <TicketDetailClient id={id} />;
// }

// export default function TicketDetailPage({ params }) {
//   return (
//     <Suspense
//       fallback={
//         <div className="min-h-screen bg-slate-950 p-8 text-center text-slate-400">
//           Loading ticket...
//         </div>
//       }
//     >
//       <TicketDetailLoader params={params} />
//     </Suspense>
//   );
// }