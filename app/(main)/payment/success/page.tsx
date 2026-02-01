import { Suspense } from "react";
import PaymentSuccess from "./PaymentSuccess";

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={"Loading..."}>
      <PaymentSuccess />
    </Suspense>
  );
}
