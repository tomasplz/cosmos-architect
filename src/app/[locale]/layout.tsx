import { getMessages, getLocale } from "next-intl/server";
import { LocaleClientLayout } from "@/infrastructure/web/components/locale/LocaleClientLayout";

export default async function LocaleLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const messages = await getMessages();

  return (
    <LocaleClientLayout locale={locale} messages={messages}>
      {children}
    </LocaleClientLayout>
  );
}
