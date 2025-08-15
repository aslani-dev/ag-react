import { Input } from "@/components/ui/input";
import type {
  IDoesFilterPassParams,
  IFilterParams,
  IRowNode,
} from "ag-grid-community";
import { useGridFilter } from "ag-grid-react";
import { useCallback, type ChangeEvent } from "react";

interface CustomFilterModel {
  value: string | null;
}

interface FilterComponentProps {
  model: CustomFilterModel | null;
  onModelChange: (model: CustomFilterModel | null) => void;
  getValue: (node: IRowNode) => string | number | undefined;
  colDef: IFilterParams["colDef"];
}

export const FilterComponent: React.FC<FilterComponentProps> = ({
  model,
  onModelChange,
  getValue,
}) => {
  const valueChanged = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      onModelChange({ value: newValue === "" ? null : newValue });
    },
    [onModelChange]
  );

  const doesFilterPass = useCallback(
    ({ node }: IDoesFilterPassParams): boolean => {
      if (!model?.value) {
        return true; // explicitly return boolean
      }
      const cellValue = getValue(node);
      return (
        cellValue
          ?.toString()
          .toLowerCase()
          .includes(model.value.toLowerCase()) ?? false
      );
    },
    [model, getValue]
  );

  const getModelAsString = useCallback(() => {
    return model?.value || "";
  }, [model]);

  useGridFilter({ doesFilterPass, getModelAsString });

  return (
    <Input
      type="text"
      value={model?.value || ""}
      onChange={valueChanged}
      placeholder="جستجو..." // Changed placeholder to Persian
      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2 text-sm
             shadow-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-400
             text-right placeholder:text-right" // Added text alignment for Persian
      style={{ direction: "rtl" }} // Ensures the text direction is right-to-left
    />
  );
};

