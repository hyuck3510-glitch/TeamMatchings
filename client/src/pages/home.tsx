import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import TeamRecruitmentForm from "@/components/TeamRecruitmentForm";
import TeamApplicationForm from "@/components/TeamApplicationForm";
import AdminButton from "@/components/AdminButton";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-primary">MateUp</h1>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <HeroSection />
        <BenefitsSection />
        <TeamRecruitmentForm />
        <TeamApplicationForm />
      </main>

      <footer className="bg-muted/50 py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 MateUp. All rights reserved.
          </p>
        </div>
      </footer>

      <AdminButton />
    </div>
  );
}
