import { redirect } from "next/navigation";
import { routes } from "@/routes/routes";
import { supabaseServerClient } from "@/supabase/server";
import { RootLayoutClient } from "./root-layout-client";

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout = async ({ children }: RootLayoutProps) => {
  const supabase = await supabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect(routes.login);
  }

  return <RootLayoutClient>{children}</RootLayoutClient>;
};
export default RootLayout;
