import { NextResponse } from "next/server";
import { z } from "zod";
import { verifyPassword } from "@/lib/auth/password";
import { createSession } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { handleRouteError, jsonError } from "@/lib/api/http";

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  try {
    const json: unknown = await request.json();
    const parsed = bodySchema.safeParse(json);
    if (!parsed.success) {
      return jsonError(400, "Credenciales inválidas", parsed.error.flatten());
    }

    const user = await prisma.user.findUnique({
      where: { email: parsed.data.email.toLowerCase() },
    });
    if (!user?.passwordHash) {
      return jsonError(401, "Correo o contraseña incorrectos");
    }

    const ok = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!ok) {
      return jsonError(401, "Correo o contraseña incorrectos");
    }

    await createSession(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        code: user.code,
        displayName: user.displayName,
        email: user.email,
      },
    });
  } catch (error) {
    return handleRouteError(error);
  }
}