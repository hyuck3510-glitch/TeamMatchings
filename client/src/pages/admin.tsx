import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";

const loginSchema = z.object({
  username: z.string().min(1, "아이디를 입력해주세요"),
  password: z.string().min(1, "비밀번호를 입력해주세요"),
});

// Mock data for demonstration
const mockRecruitments = [
  {
    id: "1",
    name: "김철수",
    email: "kim@university.ac.kr",
    school: "서울대학교",
    department: "컴퓨터공학과",
    studentId: "2021000001",
    phone: "010-1234-5678",
    recruitmentFields: ["개발", "기획"],
    projectName: "AI 챗봇 개발 프로젝트",
    description: "인공지능 기반 고객 상담 챗봇을 개발하는 프로젝트입니다.",
    createdAt: new Date().toISOString(),
  },
];

const mockApplications = [
  {
    id: "1",
    name: "이영희",
    email: "lee@university.ac.kr",
    school: "연세대학교",
    department: "산업디자인학과",
    studentId: "2020000002",
    phone: "010-9876-5432",
    desiredFields: ["디자인", "기획"],
    contestName: "2024 대학생 창업경진대회",
    introduction: "UI/UX 디자인 경험이 있으며, 사용자 중심의 디자인을 추구합니다.",
    createdAt: new Date().toISOString(),
  },
];

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [, setLocation] = useLocation();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    if (values.username === "swhjoseph" && values.password === "12345") {
      setIsLoggedIn(true);
      console.log("관리자 로그인 성공");
    } else {
      form.setError("password", {
        message: "아이디 또는 비밀번호가 일치하지 않습니다.",
      });
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
        <Card className="w-full max-w-md p-8">
          <div className="mb-8">
            <Button
              variant="ghost"
              onClick={() => setLocation('/')}
              className="mb-4"
              data-testid="button-back-home"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              홈으로
            </Button>
            <h1 className="text-3xl font-bold mb-2">관리자 로그인</h1>
            <p className="text-muted-foreground">MateUp 관리자 페이지입니다.</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>아이디</FormLabel>
                    <FormControl>
                      <Input placeholder="아이디를 입력하세요" {...field} data-testid="input-username" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>비밀번호</FormLabel>
                    <FormControl>
                      <Input 
                        type="password" 
                        placeholder="비밀번호를 입력하세요" 
                        {...field} 
                        data-testid="input-password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" data-testid="button-login">
                로그인
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">관리자 대시보드</h1>
            <p className="text-muted-foreground">실시간 신청 데이터를 확인하세요</p>
          </div>
          <Button
            variant="outline"
            onClick={() => {
              setIsLoggedIn(false);
              setLocation('/');
            }}
            data-testid="button-logout"
          >
            로그아웃
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="text-sm text-muted-foreground mb-1">총 팀원 모집</div>
            <div className="text-3xl font-bold" data-testid="text-total-recruitments">
              {mockRecruitments.length}
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-muted-foreground mb-1">총 팀 지원</div>
            <div className="text-3xl font-bold" data-testid="text-total-applications">
              {mockApplications.length}
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-muted-foreground mb-1">총 신청</div>
            <div className="text-3xl font-bold" data-testid="text-total-all">
              {mockRecruitments.length + mockApplications.length}
            </div>
          </Card>
        </div>

        <Tabs defaultValue="recruitments" className="w-full">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2">
            <TabsTrigger value="recruitments" data-testid="tab-recruitments">
              팀원 모집 신청
            </TabsTrigger>
            <TabsTrigger value="applications" data-testid="tab-applications">
              팀 지원 신청
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recruitments" className="mt-6">
            <Card>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>이름</TableHead>
                      <TableHead>학교</TableHead>
                      <TableHead>학과</TableHead>
                      <TableHead>모집 분야</TableHead>
                      <TableHead>프로젝트명</TableHead>
                      <TableHead>연락처</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockRecruitments.map((recruitment) => (
                      <TableRow key={recruitment.id} data-testid={`row-recruitment-${recruitment.id}`}>
                        <TableCell className="font-medium">{recruitment.name}</TableCell>
                        <TableCell>{recruitment.school}</TableCell>
                        <TableCell>{recruitment.department}</TableCell>
                        <TableCell>
                          <div className="flex gap-1 flex-wrap">
                            {recruitment.recruitmentFields.map((field) => (
                              <Badge key={field} variant="secondary">
                                {field}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>{recruitment.projectName}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {recruitment.email}
                        </TableCell>
                      </TableRow>
                    ))}
                    {mockRecruitments.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          신청 데이터가 없습니다
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="applications" className="mt-6">
            <Card>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>이름</TableHead>
                      <TableHead>학교</TableHead>
                      <TableHead>학과</TableHead>
                      <TableHead>원하는 분야</TableHead>
                      <TableHead>공모전명</TableHead>
                      <TableHead>연락처</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockApplications.map((application) => (
                      <TableRow key={application.id} data-testid={`row-application-${application.id}`}>
                        <TableCell className="font-medium">{application.name}</TableCell>
                        <TableCell>{application.school}</TableCell>
                        <TableCell>{application.department}</TableCell>
                        <TableCell>
                          <div className="flex gap-1 flex-wrap">
                            {application.desiredFields.map((field) => (
                              <Badge key={field} variant="secondary">
                                {field}
                              </Badge>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>{application.contestName}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {application.email}
                        </TableCell>
                      </TableRow>
                    ))}
                    {mockApplications.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                          신청 데이터가 없습니다
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
