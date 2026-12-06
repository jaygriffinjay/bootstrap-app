import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { H1, InlineCode, Lead, Paragraph } from "@/components/typography";
import { Button } from "@/components/ui/button";
import { useTRPC } from "@/lib/trpc";
import styles from "./index.module.css";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const trpc = useTRPC();
  const hello = useQuery(trpc.hello.queryOptions({ name: "world" }));

  return (
    <main className={styles.page}>
      <H1>react-app-template</H1>
      <Lead>Bun, Vite, React 19, TypeScript 7, Tailwind v4, CSS modules, shadcn on Base UI.</Lead>
      <Paragraph>
        Edit <InlineCode>src/routes/index.tsx</InlineCode> and save to see it update.
      </Paragraph>
      <div>
        <Button>A shadcn button</Button>
      </div>
      <Paragraph>{hello.data?.greeting ?? "Loading from tRPC..."}</Paragraph>
    </main>
  );
}
