import PaymentConfirmed from "./PaymentConfirmed";
import { Suspense } from "react";

export default function PaymentConfirmPage() {
  return (
    <Suspense fallback={"Loading..."}>
      <PaymentConfirmed />
    </Suspense>
  );
}
