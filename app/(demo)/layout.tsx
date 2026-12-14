import { DemoProvider } from "@/components/demo/DemoProvider";
import DemoShell from "@/components/demo/DemoShell";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <DemoProvider><DemoShell>{children}</DemoShell></DemoProvider>;
}
