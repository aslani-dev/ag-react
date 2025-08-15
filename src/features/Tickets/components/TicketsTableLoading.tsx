// import { Skeleton } from "@/components/ui/skeleton"; // Adjust the import path

// export const TicketsTableLoading = () => {
//   const rows = 6;

//   return (
//     <div className="h-full w-full flex flex-col items-center justify-center">
//       <div className="flex flex-col h-3/4 w-3/4 justify-around gap-6">
//         {Array.from({ length: rows }).map((_, i) => (
//           <Skeleton key={i} className="h-full w-full rounded" />
//         ))}
//       </div>
//     </div>
//   );
// };
import { Skeleton } from "@/components/ui/skeleton";

export const TicketsTableLoading = () => {
  const rows = 8;
  const columns = 4; // Adjust this to the number of columns in your table

  return (
    <div className="h-full w-full p-4 flex items-center justify-center">
      <div className="w-3/4">
        <div className="flex justify-between items-center p-4 gap-2">
          <Skeleton className="h-10 w-1/4 rounded" />
          <Skeleton className="h-10 w-1/4 rounded" />
          <Skeleton className="h-10 w-1/4 rounded" />
          <Skeleton className="h-10 w-1/4 rounded" />
        </div>

        {/* Table Rows Skeleton */}
        <div className="flex flex-col gap-4 p-4">
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="flex gap-2 justify-between items-center h-10 w-full"
            >
              {Array.from({ length: columns }).map((_, colIndex) => (
                <Skeleton key={colIndex} className="h-10 w-1/4 rounded" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
