"use server";


export type EnrollActionState = { error?: string } | undefined;

// Self-enrolment is closed until online payment is live. Access is given by an admin.
export async function enrollAction(
  _prevState: EnrollActionState,
  _formData: FormData
): Promise<EnrollActionState> {
  return { error: "Online payment is not open yet. Please contact us to enrol." };
}
