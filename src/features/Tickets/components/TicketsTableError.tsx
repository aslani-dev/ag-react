import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TicketsTableErrorProps {
  message?: string;
  onRetry: () => void;
}

export const TicketsTableError = ({
  message,
  onRetry,
}: TicketsTableErrorProps) => {
  return (
    <div
      className="flex min-h-screen w-full flex-col items-center justify-center px-8 prose"
      dir="rtl"
    >
      <AlertCircle
        className="mb-8 h-20 w-20 text-red-500 animate-pulse"
        aria-hidden="true"
      />
      <h1 className="!my-2 max-w-xl text-center text-gray-700">
        متاسفانه مشکلی پیش آمد
      </h1>
      <p className="!mb-8 max-w-lg text-center text-gray-600">
        {message ??
          "در حال حاضر قادر به بارگذاری لیست تیکت‌ها نیستیم. لطفاً دوباره تلاش کنید."}
      </p>
      <Button
        size="lg"
        onClick={onRetry}
        className="rounded-full !px-12 text-lg font-semibold"
      >
        تلاش مجدد
      </Button>
    </div>
  );
};
