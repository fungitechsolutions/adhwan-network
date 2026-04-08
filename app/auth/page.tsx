import AuthTabs from "@/components/auth/auth-tabs";
import { getSessionAndRedirect } from "@/utils/get-session-and-redirect";

export default async function Page() {
  await getSessionAndRedirect();
  return <AuthTabs />;
}
