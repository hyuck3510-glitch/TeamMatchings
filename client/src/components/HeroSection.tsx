import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const scrollToRecruitment = () => {
    document.getElementById('recruitment-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-20 px-4 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              완벽한 팀원을
              <br />
              <span className="text-primary">MateUp</span>에서 만나세요
            </h1>
            <p className="text-xl text-muted-foreground">
              공모전과 프로젝트를 위한 검증된 대학생 팀원 매칭 플랫폼.
              <br />
              상호 평가 시스템으로 신뢰할 수 있는 팀을 만들어보세요.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="text-lg px-8"
                onClick={scrollToRecruitment}
                data-testid="button-recruit-team"
              >
                팀원 모집하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="text-lg px-8"
                onClick={() => document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' })}
                data-testid="button-join-team"
              >
                팀 지원하기
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center p-8">
              <div className="text-center space-y-4">
                <div className="text-6xl font-bold text-primary">MateUp</div>
                <p className="text-lg text-muted-foreground">대학생 팀 매칭의 새로운 기준</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
