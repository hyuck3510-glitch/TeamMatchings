import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// 관리자 계정
export const admins = pgTable("admins", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertAdminSchema = createInsertSchema(admins).pick({
  username: true,
  password: true,
});

export type InsertAdmin = z.infer<typeof insertAdminSchema>;
export type Admin = typeof admins.$inferSelect;

// 팀원 모집 신청
export const teamRecruitments = pgTable("team_recruitments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  school: text("school").notNull(),
  department: text("department").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  recruitmentFields: text("recruitment_fields").array().notNull(),
  projectName: text("project_name").notNull(),
  description: text("description").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertTeamRecruitmentSchema = createInsertSchema(teamRecruitments).omit({
  id: true,
  createdAt: true,
});

export type InsertTeamRecruitment = z.infer<typeof insertTeamRecruitmentSchema>;
export type TeamRecruitment = typeof teamRecruitments.$inferSelect;

// 팀 지원 신청
export const teamApplications = pgTable("team_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  school: text("school").notNull(),
  department: text("department").notNull(),
  studentId: text("student_id").notNull(),
  phone: text("phone").notNull(),
  desiredFields: text("desired_fields").array().notNull(),
  contestName: text("contest_name").notNull(),
  introduction: text("introduction").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertTeamApplicationSchema = createInsertSchema(teamApplications).omit({
  id: true,
  createdAt: true,
});

export type InsertTeamApplication = z.infer<typeof insertTeamApplicationSchema>;
export type TeamApplication = typeof teamApplications.$inferSelect;
