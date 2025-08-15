import { useMemo } from "react";
import { type ColDef, type ICellRendererParams } from "ag-grid-community";
import TicketActions from "../components/TicketActions";
import type { Ticket, TicketRow } from "../constants/types";
import { FilterComponent } from "../components/FilterComponent";

export const useTicketsTableColumns = (
  setSelectedTicket: (ticket: Ticket | undefined) => void
) => {
  const columnDefs: ColDef<TicketRow>[] = useMemo(
    () => [
      {
        field: "createdAt",
        headerName: "تاریخ ایجاد",
      },

      {
        headerName: "ویژگی ها",
        children: [
          {
            field: "status",
            headerName: "وضعیت",
            flex: 2,
            filter: FilterComponent,
          },
          {
            field: "priority",
             filter: FilterComponent,
            headerName: "اولویت",
            flex: 2,
          },
          {
            field: "type",
            filter: FilterComponent,
            headerName: "نوع",
            flex: 2,
          },
        ],
      },
      {
        field: "description",
        headerName: "توضیحات",
        tooltipField: "description",
      },
      {
        field: "title",
        filter: FilterComponent,
        headerName: "عنوان",
      },
      {
        field: "id",
         filter: FilterComponent,
        headerName: "آیدی",
      },
      {
        field: "actions",
        pinned: "left",
        headerName: "عملیات",
        cellRenderer: (params: ICellRendererParams<Ticket>) => (
          <TicketActions
            ticket={params.value}
            setSelectedTicket={setSelectedTicket}
          />
        ),
        width: 120,
      },
    ],
    [setSelectedTicket]
  );

  return columnDefs;
};
