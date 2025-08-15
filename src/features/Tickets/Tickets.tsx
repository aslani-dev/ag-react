import { TicketsTableError } from "./components/TicketsTableError";
import { TicketsTableLoading } from "./components/TicketsTableLoading";
import { useTicketsQuery } from "./hooks/useTicketsQuery";
import { AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule,
  ModuleRegistry,
  type ColDef,
} from "ag-grid-community";
import type {
  Ticket,
  TicketPriority,
  TicketRow,
  TicketStatus,
  TicketType,
} from "./constants/types";
import { useState } from "react";
import ModalBase from "@/components/Modal";
import { DeleteTicket } from "./components/DeleteTicket";
import EditTicket from "./components/EditTicket";
import { Button } from "@/components/ui/button";
import { CreateTicket } from "./components/CreateTicket";
import { useTicketsTableColumns } from "./hooks/useTicketsTableColumns";
import useScreenSize from "@/hooks/useScreenSize";
import { ticketPersian } from "./constants/translates";


ModuleRegistry.registerModules([AllCommunityModule]);

export const Tickets = () => {
  const { data: tickets, isPending, isError, refetch } = useTicketsQuery();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | undefined>(
    undefined
  );
  const { isMobileView, isTabletView } = useScreenSize();

  const clomunDefs: ColDef<TicketRow>[] =
    useTicketsTableColumns(setSelectedTicket);

  if (isPending) return <TicketsTableLoading />;
  if (isError) return <TicketsTableError onRetry={refetch} />;

  const rowData: TicketRow[] =
    tickets?.map((ticket: Ticket) => ({
      id: ticket.id,
      title: ticket.title,
      createdAt: ticket.createdAt,
      description: ticket.description,
      status: ticketPersian[ticket.status] as TicketStatus,
      priority: ticketPersian[ticket.priority] as TicketPriority,
      type: ticketPersian[ticket.type] as TicketType,
      actions: ticket,
    })) || [];

  const defaultColDef: ColDef = {
    flex: 3,
    cellClass: "text-center ",
    wrapHeaderText: true,
    minWidth: isMobileView ? 100 : isTabletView ? 120 : 150,
  };

  return (
    <div className="w-full h-screen flex items-center justify-center flex-[3]">
      <div className="ag-theme-alpine w-full max-w-screen-lg h-[480px]">
        <Button className="mb-2">
          <ModalBase.Trigger modalId="create-ticket">
            تیکت جدید +
          </ModalBase.Trigger>
        </Button>
        <AgGridReact
          rowData={rowData}
          columnDefs={clomunDefs}
          defaultColDef={defaultColDef}
          rowClassRules={{
            "!bg-red-100": (params) => {
              return params.data?.priority == "بحرانی";
            },
          }}
          pagination={true}
          paginationPageSize={8}
          paginationPageSizeSelector={[8, 16, 24]}
        />
        {selectedTicket && <DeleteTicket ticket={selectedTicket} />}
        {selectedTicket && <EditTicket ticket={selectedTicket} />}
        <CreateTicket />
      </div>
    </div>
  );
};
