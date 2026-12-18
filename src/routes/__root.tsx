import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LanguageProvider } from "@/lib/i18n";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[65vh] items-center justify-center px-5 py-20">
      <div className="max-w-lg text-center">
        <p className="font-display text-8xl font-semibold text-primary/20">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-primary">
          ეს ბილიკი ვერ მოიძებნა
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground">
          შესაძლოა, გვერდის მისამართი შეცვლილია. დავუბრუნდეთ მთავარს და ახალი მარშრუტი ერთად
          შევადგინოთ.
          <br />
          <span lang="en">This trail could not be found. Let’s return home.</span>
        </p>
        <Link
          to="/"
          className="mt-7 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground"
        >
          მთავარზე დაბრუნება · Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl font-semibold text-primary">გვერდი ვერ ჩაიტვირთა</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          დროებითი შეფერხებაა. სცადე ხელახლა ან დაბრუნდი მთავარ გვერდზე.
          <br />
          <span lang="en">Something interrupted this page. Please try again.</span>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            ხელახლა · Retry
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-primary"
          >
            მთავარი · Home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "აღმოაჩინე ლაგოდეხი" },
      {
        name: "description",
        content: "ლაგოდეხის ბუნება, ისტორია, ტრადიციები და ინტერაქტიული ტურისტული მარშრუტები.",
      },
      { name: "author", content: "აღმოაჩინე ლაგოდეხი" },
      { property: "og:title", content: "აღმოაჩინე ლაგოდეხი" },
      {
        property: "og:description",
        content: "ლაგოდეხის ბუნება, ისტორია, ტრადიციები და ინტერაქტიული ტურისტული მარშრუტები.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;500;600;700&family=Noto+Serif+Georgian:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="ka">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function ScrollToTop() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <ScrollToTop />
        <Header />
        <main id="main-content">
          <Outlet />
        </main>
        <Footer />
        <Toaster position="bottom-center" closeButton />
      </LanguageProvider>
    </QueryClientProvider>
  );
}
