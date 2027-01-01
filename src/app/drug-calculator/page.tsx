"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function DrugCalculatorPage() {
  const [weight, setWeight] = useState(20);
  const [dose, setDose] = useState(15);
  const [frequency, setFrequency] = useState(3);
  const [strength, setStrength] = useState(120);

  const result = useMemo(() => {
    const singleDose = weight * dose;
    const dailyDose = singleDose * frequency;
    const volume = strength > 0 ? (singleDose / strength) * 5 : 0;
    return { singleDose, dailyDose, volume };
  }, [weight, dose, frequency, strength]);

  return (
    <AppShell title="Drug Dosage Calculator">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <div className="mb-5 flex items-center gap-3">
            <Calculator className="h-6 w-6 text-primary" />
            <h2 className="text-xl font-bold">Weight-based dose</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Weight (kg)
              <Input className="mt-2" type="number" value={weight} onChange={(event) => setWeight(Number(event.target.value))} />
            </label>
            <label className="text-sm font-medium">
              Dose (mg/kg/dose)
              <Input className="mt-2" type="number" value={dose} onChange={(event) => setDose(Number(event.target.value))} />
            </label>
            <label className="text-sm font-medium">
              Frequency per day
              <Input className="mt-2" type="number" value={frequency} onChange={(event) => setFrequency(Number(event.target.value))} />
            </label>
            <label className="text-sm font-medium">
              Syrup strength (mg/5ml)
              <Input className="mt-2" type="number" value={strength} onChange={(event) => setStrength(Number(event.target.value))} />
            </label>
          </div>
        </Card>
        <Card>
          <h2 className="text-xl font-bold">Calculated result</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Single dose</p>
              <p className="mt-2 text-2xl font-bold">{result.singleDose.toFixed(1)} mg</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Daily dose</p>
              <p className="mt-2 text-2xl font-bold">{result.dailyDose.toFixed(1)} mg</p>
            </div>
            <div className="rounded-lg bg-muted p-4">
              <p className="text-sm text-muted-foreground">Volume</p>
              <p className="mt-2 text-2xl font-bold">{result.volume.toFixed(1)} ml</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-muted-foreground">
            Formula: weight x mg/kg/dose. Confirm maximum doses, indication, renal/hepatic adjustment, allergies, pregnancy status, and local protocol before use.
          </p>
        </Card>
      </div>
    </AppShell>
  );
}
