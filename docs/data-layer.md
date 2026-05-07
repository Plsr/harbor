# Data Layer Architecture

## Overview

All application layer logic lives under `app/data/`. This separates infrastructure concerns (data sources) from business logic, and business logic from the presentation layer (pages, Server Actions, Route Handlers).

```
app/
  data/
    repositories/   ← data source access
    services/       ← application logic, one per presentation caller
    shared/         ← pure shared functions used across services
    context/        ← context object types and factories
```

---

## Repositories

Repositories are the only place that talks to a data source — a database, an external API, the filesystem, etc. They contain no business logic: just queries and mappings.

Each repository is responsible for one domain entity.

```
app/data/repositories/
  user.repository.ts
  blog.repository.ts
```

Repositories are classes with no constructor that expose static methods. This makes call sites read clearly without needing to instantiate anything.

```ts
// app/data/repositories/user.repository.ts
export class UserRepository {
  static async findByEmail(email: string) {
    return db.query.users.findFirst({ where: eq(users.email, email) });
  }

  static async findById(id: string) {
    return db.query.users.findFirst({ where: eq(users.id, id) });
  }
}
```

Call sites read as `UserRepository.findById(id)` — no instantiation, no imports of individual functions.

Repositories return raw data shapes. Transformation into presentation-ready types happens in the service layer.

---

## Services

A service is the single entry point for a caller in the presentation layer. Each page, Server Action, or Route Handler has exactly one corresponding service.

```
app/data/services/
  dashboard.service.ts      ← called by app/(protected)/dashboard/page.tsx
  auth.service.ts           ← called by auth Server Actions
  publish-post.service.ts   ← called by the publish post Server Action
```

This 1:1 mapping keeps side effects explicit and contained. If a caller does three things, they all live in one service — no hunting across files.

Services return only the fields the presentation layer needs — not full repository objects. This makes the data contract between layers explicit and prevents leaking database shapes into the UI.

```ts
// app/data/services/dashboard.service.ts
import { BlogRepository } from "@/app/data/repositories/blog.repository";
import type { DashboardContext } from "@/app/data/context/dashboard.context";

type BlogSummary = {
  id: string;
  title: string;
  publishedAt: string | null;
};

type DashboardData = {
  blogs: BlogSummary[];
};

export async function getDashboardData(
  ctx: DashboardContext
): Promise<DashboardData> {
  const blogs = await BlogRepository.findByUserId(ctx.userId);
  return {
    blogs: blogs.map(({ id, title, publishedAt }) => ({
      id,
      title,
      publishedAt,
    })),
  };
}
```

Services do not import from `next/headers`, `next/cookies`, or any other presentation-layer module. All request-scoped data arrives via the context object.

### Shared logic

When multiple services need the same logic, extract it into a plain function under `shared/`. Shared functions are not services — they have no side effects and no context dependency.

```
app/data/shared/
  format-date.ts
  slugify.ts
```

---

## Context Objects

Context objects carry request-scoped data from the presentation layer into services. They are created at the boundary (page, action, handler) and passed into the service call.

This avoids threading cookies, headers, or session data through every function signature, and keeps services decoupled from Next.js internals.

```
app/data/context/
  dashboard.context.ts
  auth.context.ts
```

```ts
// app/data/context/dashboard.context.ts
export type DashboardContext = {
  userId: string;
};

export async function createDashboardContext(): Promise<DashboardContext> {
  const session = await getSession(); // presentation-layer call
  return { userId: session.userId };
}
```

The presentation layer creates the context and passes it in:

```ts
// app/(protected)/dashboard/page.tsx
import { createDashboardContext } from '@/app/data/context/dashboard.context'
import { getDashboardData } from '@/app/data/services/dashboard.service'

export default async function DashboardPage() {
  const ctx = await createDashboardContext()
  const { blogs } = await getDashboardData(ctx)
  return <BlogList blogs={blogs} />
}
```

---

## Rules

- Presentation layer calls services, never repositories directly.
- Services call repositories and shared functions; never presentation-layer APIs.
- Context factories are the only place that may call `cookies()`, `headers()`, or `auth()`.
- One service file per presentation-layer caller — no shared service files.
- Repositories are classes with static methods only — no constructor, no instantiation.
- Services return explicit, minimal types — only the fields the caller needs, never raw repository objects.
