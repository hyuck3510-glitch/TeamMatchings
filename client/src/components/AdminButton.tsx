import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import { useLocation } from "wouter";

export default function AdminButton() {
  const [, setLocation] = useLocation();

  return (
    <Button
      size="icon"
      variant="secondary"
      className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-lg hover:scale-110 transition-transform z-50"
      onClick={() => setLocation('/admin')}
      data-testid="button-admin"
    >
      <Shield className="h-6 w-6" />
    </Button>
  );
}
