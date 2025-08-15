import type { FC } from "react";
import type { FormValues } from "../constants/types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ticketPersian } from "../constants/translates";

const TicketSelectInput: FC<{
  name: keyof FormValues;
  options: string[];
  placeholder: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
}> = ({ name, options, placeholder, error, value, onChange }) => {
  return (
    <Select value={value} onValueChange={onChange} error={error}>
      <SelectTrigger className="w-[250px] max-md:!min-w-full !max-w-full ">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((option, index) => (
            <SelectItem key={`${name}-${index}`} value={option}>
              {ticketPersian[option as keyof typeof ticketPersian]}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};

export default TicketSelectInput;
