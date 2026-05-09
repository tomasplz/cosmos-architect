"use client";

import { NextIntlClientProvider } from "next-intl";
import { NavBar } from "@/infrastructure/web/components/navigation/NavBar";
import { Starfield } from "@/infrastructure/web/components/galaxy/Starfield";
import { AchievementToast } from "@/infrastructure/web/components/rewards/AchievementToast";

export function LocaleClientLayout({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: string;
  messages: Record<string, unknown>;
}) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Starfield />
      <NavBar />
      <main className="flex-1 relative z-10">{children}</main>
      <AchievementToast />
    </NextIntlClientProvider>
  );
}
