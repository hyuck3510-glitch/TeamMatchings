import { db } from "./db";
import { admins } from "@shared/schema";
import bcrypt from "bcrypt";

// WARNING: This seed script is for development only!
// For production, use environment variables and secure credential management.

async function seedAdmin() {
  try {
    // Development credentials - NEVER use these in production!
    const username = "swhjoseph";
    const password = "12345";
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    await db.insert(admins).values({
      username,
      password: hashedPassword,
    });
    
    console.log("관리자 계정이 성공적으로 생성되었습니다.");
    console.log(`아이디: ${username}`);
    console.log(`비밀번호: ${password}`);
    console.log("\n⚠️  경고: 프로덕션 환경에서는 이 스크립트를 삭제하고 환경 변수를 사용하세요!");
    
    process.exit(0);
  } catch (error) {
    console.error("관리자 계정 생성 실패:", error);
    process.exit(1);
  }
}

seedAdmin();
