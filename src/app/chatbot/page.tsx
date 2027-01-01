import { AppShell } from "@/components/app-shell";
import { MedicalTutorChat } from "@/components/chat/medical-tutor-chat";

export default function ChatbotPage() {
  return (
    <AppShell title="AI Medical Tutor">
      <MedicalTutorChat />
    </AppShell>
  );
}
