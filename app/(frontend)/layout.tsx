import RootLayout from "@/components/root-layout/root-layout";
import { routes } from "@/routes/routes";
import { supabaseServerClient } from "@/supabase/server";
import { redirect } from "next/navigation";
import { ReactNode } from "react";

const FrontendLayout = async ({ children }: { children: ReactNode }) => {
  const supabase = await supabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(routes.login);
  }
  return <RootLayout>{children}</RootLayout>;
};
export default FrontendLayout;
