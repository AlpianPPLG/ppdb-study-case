import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { executeQuery } from "./database"
import { generateUUID } from "./utils"

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key"

export interface User {
  id: string
  email: string
  role: "USER" | "ADMIN"
  created_at: string
  applicantId?: string
}

export interface AuthResult {
  success: boolean
  user?: User
  token?: string
  message?: string
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword)
}

// Generate JWT token
export function generateToken(user: User): string {
  return jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: "7d" },
  )
}

// Verify JWT token
export function verifyToken(token: string): any {
  try {
    return jwt.verify(token, JWT_SECRET)
  } catch (error) {
    return null
  }
}

// Register user
export async function registerUser(
  email: string,
  password: string,
  role: "USER" | "ADMIN" = "USER",
): Promise<AuthResult> {
  try {
    // Check if user already exists
    const existingUser = (await executeQuery("SELECT id FROM users WHERE email = ?", [email])) as any[]

    if (existingUser.length > 0) {
      return { success: false, message: "Email sudah terdaftar" }
    }

    // Hash password
    const hashedPassword = await hashPassword(password)

    // Generate UUID for new user
    const userId = generateUUID()

    // Insert new user
    const result = (await executeQuery("INSERT INTO users (id, email, password, role) VALUES (?, ?, ?, ?)", [
      userId,
      email,
      hashedPassword,
      role,
    ])) as any

    // Get the created user
    const newUser = (await executeQuery("SELECT id, email, role, created_at FROM users WHERE email = ?", [
      email,
    ])) as any[]

    if (newUser.length === 0) {
      return { success: false, message: "Gagal membuat akun" }
    }

    const user = newUser[0]
    const token = generateToken(user)

    return {
      success: true,
      user,
      token,
      message: "Akun berhasil dibuat",
    }
  } catch (error) {
    console.error("Register error:", error)
    return { success: false, message: "Terjadi kesalahan sistem" }
  }
}

// Login user
export async function loginUser(email: string, password: string): Promise<AuthResult> {
  try {
    // Get user by email
    const users = (await executeQuery("SELECT id, email, password, role, created_at FROM users WHERE email = ?", [
      email,
    ])) as any[]

    if (users.length === 0) {
      return { success: false, message: "Email atau password salah" }
    }

    const user = users[0]

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password)
    if (!isValidPassword) {
      return { success: false, message: "Email atau password salah" }
    }

    // Remove password from user object
    const { password: _, ...userWithoutPassword } = user
    const token = generateToken(userWithoutPassword)

    return {
      success: true,
      user: userWithoutPassword,
      token,
      message: "Login berhasil",
    }
  } catch (error) {
    console.error("Login error:", error)
    return { success: false, message: "Terjadi kesalahan sistem" }
  }
}

// Get user by token
export async function getUserByToken(token: string): Promise<User | null> {
  try {
    const decoded = verifyToken(token)
    if (!decoded) return null

    const users = (await executeQuery("SELECT id, email, role, created_at FROM users WHERE id = ?", [
      decoded.id,
    ])) as any[]

    return users.length > 0 ? users[0] : null
  } catch (error) {
    console.error("Get user by token error:", error)
    return null
  }
}
