import { useCallback, type ChangeEvent, type FC } from "react";

interface CustomFilterModel {
  value: string | null;
}

interface FloatingFilterComponentProps {
  model: CustomFilterModel | null;
  onModelChange: (model: CustomFilterModel | null) => void;
}

export const FloatingFilterComponent: FC<FloatingFilterComponentProps> = ({
  model,
  onModelChange,
}) => {
  const valueChanged = useCallback(
    (p: ChangeEvent<HTMLInputElement>) => {
      const newValue = p.target.value;
      onModelChange({ value: newValue == "" ? null : newValue });
    },
    [onModelChange]
  );

  return (
    <input
      value={model?.value || ""}
      placeholder="search "
      onChange={valueChanged}
      className="w-[50px]"
    />
  );
};
