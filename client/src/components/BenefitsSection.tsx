import { Card } from "@/components/ui/card";
import { Star, Shield, TrendingUp } from "lucide-react";

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Star,
      title: "상호 평가 시스템",
      description: "프로젝트 완료 후 팀원들을 평가하고, 평가 기록을 바탕으로 검증된 팀원을 찾을 수 있어요."
    },
    {
      icon: Shield,
      title: "검증된 팀원 매칭",
      description: "대학생 인증을 거친 신뢰할 수 있는 팀원들과 함께 안전하게 프로젝트를 진행하세요."
    },
    {
      icon: TrendingUp,
      title: "포트폴리오 구축",
      description: "다양한 프로젝트 경험과 평가 기록으로 나만의 포트폴리오를 만들어가세요."
    }
  ];

  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            왜 MateUp을 사용해야 할까요?
          </h2>
          <p className="text-xl text-muted-foreground">
            성공적인 팀 프로젝트를 위한 완벽한 솔루션
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-8 hover-elevate transition-all duration-300"
                data-testid={`card-benefit-${index}`}
              >
                <div className="mb-6">
                  <div className="w-14 h-14 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Icon className="h-7 w-7 text-accent-foreground" />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
