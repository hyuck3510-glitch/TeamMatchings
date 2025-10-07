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
import { ArrowLeft, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { TeamRecruitment, TeamApplication } from "@shared/schema";

const loginSchema = z.object({
  username: z.string().min(1, "아이디를 입력해주세요"),
  password: z.string().min(1, "비밀번호를 입력해주세요"),
});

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

  const { data: recruitments = [], isLoading: recruitmentsLoading } = useQuery<TeamRecruitment[]>({
    queryKey: ['/api/team-recruitments'],
    enabled: isLoggedIn,
  });

  const { data: applications = [], isLoading: applicationsLoading } = useQuery<TeamApplication[]>({
    queryKey: ['/api/team-applications'],
    enabled: isLoggedIn,
  });

  const onSubmit = async (values: z.infer<typeof loginSchema>) => {
    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok) {
        form.setError("password", {
          message: data.error || "아이디 또는 비밀번호가 일치하지 않습니다.",
        });
        return;
      }

      setIsLoggedIn(true);
      console.log("관리자 로그인 성공");
    } catch (error) {
      console.error("Login error:", error);
      form.setError("password", {
        message: "서버 오류가 발생했습니다.",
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
              {recruitments.length}
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-muted-foreground mb-1">총 팀 지원</div>
            <div className="text-3xl font-bold" data-testid="text-total-applications">
              {applications.length}
            </div>
          </Card>
          <Card className="p-6">
            <div className="text-sm text-muted-foreground mb-1">총 신청</div>
            <div className="text-3xl font-bold" data-testid="text-total-all">
              {recruitments.length + applications.length}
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
                    {recruitmentsLoading ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8">
                          <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                        </TableCell>
                      </TableRow>
                    ) : recruitments.length > 0 ? (
                      recruitments.map((recruitment) => (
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
                      ))
                    ) : (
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
                    {applicationsLoading ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8">
                          <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                        </TableCell>
                      </TableRow>
                    ) : applications.length > 0 ? (
                      applications.map((application) => (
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
                      ))
                    ) : (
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
