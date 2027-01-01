import { NextResponse } from "next/server";
import { z } from "zod";

const dosageSchema = z.object({
  weightKg: z.number().positive(),
  doseMgPerKg: z.number().positive(),
  frequencyPerDay: z.number().int().positive(),
  strengthMgPer5Ml: z.number().positive()
});

export async function POST(request: Request) {
  const parsed = dosageSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid dosage payload." }, { status: 400 });
  }

  const { weightKg, doseMgPerKg, frequencyPerDay, strengthMgPer5Ml } = parsed.data;
  const singleDoseMg = weightKg * doseMgPerKg;
  const dailyDoseMg = singleDoseMg * frequencyPerDay;
  const volumeMl = (singleDoseMg / strengthMgPer5Ml) * 5;

  return NextResponse.json({
    calculation: {
      single_dose_mg: Number(singleDoseMg.toFixed(2)),
      daily_dose_mg: Number(dailyDoseMg.toFixed(2)),
      volume_ml: Number(volumeMl.toFixed(2)),
      formula: "weightKg x doseMgPerKg = singleDoseMg; singleDoseMg / strengthMgPer5Ml x 5 = volumeMl"
    },
    safety_checks: [
      "Confirm indication and maximum recommended dose.",
      "Check allergies, pregnancy status, renal and hepatic function.",
      "Confirm local protocol and formulation strength before administration."
    ]
  });
}
