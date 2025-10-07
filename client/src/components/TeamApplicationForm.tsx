import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card } from "@/components/ui/card";
import { Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";

const formSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요"),
  email: z.string().email("올바른 이메일 주소를 입력해주세요"),
  school: z.string().min(1, "학교명을 입력해주세요"),
  department: z.string().min(1, "학과를 입력해주세요"),
  studentId: z.string().length(8, "학번은 8자리를 입력해주세요"),
  phone: z.string().min(1, "전화번호를 입력해주세요"),
  desiredFields: z.array(z.string()).min(1, "최소 1개 이상의 분야를 선택해주세요"),
  contestName: z.string().min(1, "공모전 이름을 입력해주세요"),
  introduction: z.string().min(10, "최소 10자 이상 입력해주세요"),
});

const defaultFields = ["기획", "디자인", "개발", "마케팅"];

export default function TeamApplicationForm() {
  const { toast } = useToast();
  const [customFields, setCustomFields] = useState<string[]>([]);
  const [newField, setNewField] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      school: "",
      department: "",
      studentId: "",
      phone: "",
      desiredFields: [],
      contestName: "",
      introduction: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await fetch('/api/team-applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error('신청 처리 중 오류가 발생했습니다');
      }

      toast({
        title: "지원이 접수되었습니다! ✅",
        description: "팀 매칭 결과를 빠른 시일 내에 안내드리겠습니다.",
      });
      form.reset();
      setCustomFields([]);
      queryClient.invalidateQueries({ queryKey: ['/api/team-applications'] });
    } catch (error) {
      console.error("팀 지원 신청 오류:", error);
      toast({
        title: "신청 실패",
        description: "신청 처리 중 오류가 발생했습니다. 다시 시도해주세요.",
        variant: "destructive",
      });
    }
  };

  const addCustomField = () => {
    if (newField.trim() && !customFields.includes(newField.trim())) {
      setCustomFields([...customFields, newField.trim()]);
      setNewField("");
    }
  };

  const removeCustomField = (field: string) => {
    setCustomFields(customFields.filter(f => f !== field));
    const currentFields = form.getValues("desiredFields");
    form.setValue("desiredFields", currentFields.filter(f => f !== field));
  };

  const allFields = [...defaultFields, ...customFields];

  return (
    <section id="application-form" className="py-20 px-4 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">팀 지원하기</h2>
          <p className="text-xl text-muted-foreground">
            팀에 합류하고 싶으신가요? 지원 정보를 등록해주세요.
          </p>
        </div>

        <Card className="p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">지원자 정보</h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이름</FormLabel>
                        <FormControl>
                          <Input placeholder="홍길동" {...field} data-testid="input-applicant-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>이메일</FormLabel>
                        <FormControl>
                          <Input placeholder="example@university.ac.kr" {...field} data-testid="input-applicant-email" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="school"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>학교명</FormLabel>
                        <FormControl>
                          <Input placeholder="서울대학교" {...field} data-testid="input-applicant-school" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="department"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>학과</FormLabel>
                        <FormControl>
                          <Input placeholder="컴퓨터공학과" {...field} data-testid="input-applicant-department" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="studentId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>학번</FormLabel>
                        <FormControl>
                          <Input placeholder="20210000" {...field} data-testid="input-applicant-student-id" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>전화번호</FormLabel>
                        <FormControl>
                          <Input placeholder="010-0000-0000" {...field} data-testid="input-applicant-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold">원하는 분야</h3>
                
                <FormField
                  control={form.control}
                  name="desiredFields"
                  render={() => (
                    <FormItem>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {allFields.map((field) => (
                            <FormField
                              key={field}
                              control={form.control}
                              name="desiredFields"
                              render={({ field: formField }) => (
                                <FormItem className="flex items-center space-x-2 space-y-0">
                                  <FormControl>
                                    <Checkbox
                                      checked={formField.value?.includes(field)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? formField.onChange([...formField.value, field])
                                          : formField.onChange(
                                              formField.value?.filter((value) => value !== field)
                                            );
                                      }}
                                      data-testid={`checkbox-desired-${field}`}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal cursor-pointer">
                                    {field}
                                  </FormLabel>
                                  {customFields.includes(field) && (
                                    <Button
                                      type="button"
                                      variant="ghost"
                                      size="icon"
                                      className="h-6 w-6 ml-auto"
                                      onClick={() => removeCustomField(field)}
                                      data-testid={`button-remove-desired-${field}`}
                                    >
                                      <X className="h-3 w-3" />
                                    </Button>
                                  )}
                                </FormItem>
                              )}
                            />
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <Input
                            placeholder="다른 분야 추가하기"
                            value={newField}
                            onChange={(e) => setNewField(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomField())}
                            data-testid="input-custom-desired-field"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            onClick={addCustomField}
                            data-testid="button-add-desired-field"
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold">지원 정보</h3>
                
                <FormField
                  control={form.control}
                  name="contestName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>공모전 이름</FormLabel>
                      <FormControl>
                        <Input placeholder="2024 대학생 창업경진대회" {...field} data-testid="input-contest-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="introduction"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>간단한 자기소개 및 능력</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="자신의 경험, 능력, 관심사에 대해 작성해주세요..."
                          className="min-h-32"
                          {...field}
                          data-testid="textarea-introduction"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full text-lg"
                data-testid="button-submit-application"
              >
                팀 지원 신청하기
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
