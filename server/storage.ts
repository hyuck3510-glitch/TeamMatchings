import { 
  admins, 
  teamRecruitments, 
  teamApplications,
  type Admin, 
  type InsertAdmin,
  type TeamRecruitment,
  type InsertTeamRecruitment,
  type TeamApplication,
  type InsertTeamApplication
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Admin methods
  getAdminByUsername(username: string): Promise<Admin | undefined>;
  createAdmin(admin: InsertAdmin): Promise<Admin>;
  
  // Team Recruitment methods
  getAllTeamRecruitments(): Promise<TeamRecruitment[]>;
  createTeamRecruitment(recruitment: InsertTeamRecruitment): Promise<TeamRecruitment>;
  
  // Team Application methods
  getAllTeamApplications(): Promise<TeamApplication[]>;
  createTeamApplication(application: InsertTeamApplication): Promise<TeamApplication>;
}

export class DatabaseStorage implements IStorage {
  // Admin methods
  async getAdminByUsername(username: string): Promise<Admin | undefined> {
    const [admin] = await db.select().from(admins).where(eq(admins.username, username));
    return admin || undefined;
  }

  async createAdmin(insertAdmin: InsertAdmin): Promise<Admin> {
    const [admin] = await db
      .insert(admins)
      .values(insertAdmin)
      .returning();
    return admin;
  }

  // Team Recruitment methods
  async getAllTeamRecruitments(): Promise<TeamRecruitment[]> {
    return await db.select().from(teamRecruitments).orderBy(desc(teamRecruitments.createdAt));
  }

  async createTeamRecruitment(recruitment: InsertTeamRecruitment): Promise<TeamRecruitment> {
    const [created] = await db
      .insert(teamRecruitments)
      .values(recruitment)
      .returning();
    return created;
  }

  // Team Application methods
  async getAllTeamApplications(): Promise<TeamApplication[]> {
    return await db.select().from(teamApplications).orderBy(desc(teamApplications.createdAt));
  }

  async createTeamApplication(application: InsertTeamApplication): Promise<TeamApplication> {
    const [created] = await db
      .insert(teamApplications)
      .values(application)
      .returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
