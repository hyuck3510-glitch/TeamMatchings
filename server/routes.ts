import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTeamRecruitmentSchema, insertTeamApplicationSchema } from "@shared/schema";
import bcrypt from "bcrypt";

export async function registerRoutes(app: Express): Promise<Server> {
  // 관리자 로그인
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ error: "아이디와 비밀번호를 입력해주세요" });
      }

      const admin = await storage.getAdminByUsername(username);
      
      if (!admin) {
        return res.status(401).json({ error: "아이디 또는 비밀번호가 일치하지 않습니다" });
      }

      const isValidPassword = await bcrypt.compare(password, admin.password);
      
      if (!isValidPassword) {
        return res.status(401).json({ error: "아이디 또는 비밀번호가 일치하지 않습니다" });
      }

      res.json({ success: true, message: "로그인 성공" });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "서버 오류가 발생했습니다" });
    }
  });

  // 팀원 모집 신청 생성
  app.post("/api/team-recruitments", async (req, res) => {
    try {
      const validatedData = insertTeamRecruitmentSchema.parse(req.body);
      const recruitment = await storage.createTeamRecruitment(validatedData);
      res.json(recruitment);
    } catch (error) {
      console.error("Create recruitment error:", error);
      res.status(400).json({ error: "신청 정보가 올바르지 않습니다" });
    }
  });

  // 모든 팀원 모집 신청 조회
  app.get("/api/team-recruitments", async (req, res) => {
    try {
      const recruitments = await storage.getAllTeamRecruitments();
      res.json(recruitments);
    } catch (error) {
      console.error("Get recruitments error:", error);
      res.status(500).json({ error: "서버 오류가 발생했습니다" });
    }
  });

  // 팀 지원 신청 생성
  app.post("/api/team-applications", async (req, res) => {
    try {
      const validatedData = insertTeamApplicationSchema.parse(req.body);
      const application = await storage.createTeamApplication(validatedData);
      res.json(application);
    } catch (error) {
      console.error("Create application error:", error);
      res.status(400).json({ error: "신청 정보가 올바르지 않습니다" });
    }
  });

  // 모든 팀 지원 신청 조회
  app.get("/api/team-applications", async (req, res) => {
    try {
      const applications = await storage.getAllTeamApplications();
      res.json(applications);
    } catch (error) {
      console.error("Get applications error:", error);
      res.status(500).json({ error: "서버 오류가 발생했습니다" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
