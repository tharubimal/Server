import z from "zod";

export const loginSchema = z.object({
  params: z.object({}).default({}),
  body: z.object({
    email: z.email({
      error: (issue) =>
        issue.input === undefined
          ? "email is required"
          : "invalid email format",
    }),
    password: z.string({
      error: (issue) =>
        issue.input === undefined
          ? "password is required"
          : "password must be string",
    }),
  }),
  query: z.object({}).default({}),
});

// registerSchema =
