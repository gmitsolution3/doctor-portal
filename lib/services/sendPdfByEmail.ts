const blobToBase64 = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result?.toString().split(",")[1];
      resolve(base64!);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });

export async function sendPdfByEmail(pdfBlob: Blob, data: any) {
  const base64Pdf = await blobToBase64(pdfBlob);

  await fetch("/api/send-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      pdfBase64: base64Pdf,
      fileName: `Receipt_${data.trxID}.pdf`,
      email: data.appointmentId.patientEmail,
      data,
    }),
  });
}

export async function sendPrescriptionPdfByEmail(
  pdfBlob: Blob,
  data: any,
) {
  const base64Pdf = await blobToBase64(pdfBlob);

  await fetch("/api/send-prescription", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      pdfBase64: base64Pdf,
      fileName: `prescription.pdf`,
      email: data.email,
    }),
  });
}
