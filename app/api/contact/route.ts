import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid business email address"),
  phone: z.string().optional(),
  companyName: z.string().min(2, "Company name is required"),
  service: z.string().min(1, "Please select a service of interest"),
  enquiryType: z.enum(["business", "partner", "general"]).default("business"),
  message: z.string().min(10, "Message must be at least 10 characters long"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = contactSchema.parse(body);

    console.log("[ABIS Contact Enquiry Validated - Preview Mode]", {
      timestamp: new Date().toISOString(),
      service: validated.service,
      enquiryType: validated.enquiryType,
    });

    return NextResponse.json({
      success: true,
      message:
        "Enquiry input validated. Email delivery is not yet connected; please email hr@akshayaitsolutions.com directly.",
      data: {
        referenceId: `ABIS-VAL-${Math.floor(100000 + Math.random() * 900000)}`,
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the highlighted form errors.",
          errors: error.errors.map((e) => ({
            field: e.path.join("."),
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message:
          "Unable to validate your enquiry. Please email hr@akshayaitsolutions.com directly.",
      },
      { status: 500 }
    );
  }
}
