import { z } from "zod";

const schema = z.object({
  email: z.string().email(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = schema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { message: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    return Response.json({
      message: "You are subscribed. We will send event and product updates by email.",
    });
  } catch {
    return Response.json({ message: "Invalid request payload." }, { status: 400 });
  }
}
