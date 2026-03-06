import { useEffect, useRef, useState } from "react";
import Design3 from "@/components/designs/Design3";
import Design4 from "@/components/designs/Design4";
import Design5 from "@/components/designs/Design5";
import { useTelegram } from "@/hooks/useTelegram";
import { captureEvent, identifyUser, registerSuperProperties } from "@/lib/analytics";

type DesignId = 3 | 4 | 5;

const designs: DesignId[] = [3, 4, 5];

const getNextDesign = (currentDesign: DesignId): DesignId => {
  const currentIndex = designs.findIndex((design) => design === currentDesign);
  const nextIndex = (currentIndex + 1) % designs.length;
  return designs[nextIndex];
};

interface TelegramVerifyResponse {
  valid: boolean;
  authDate?: string;
  queryId?: string;
  startParam?: string;
  user?: {
    id: number;
    first_name?: string;
    last_name?: string;
    username?: string;
    language_code?: string;
  };
  message?: string;
}

export default function Main() {
  const [currentDesign, setCurrentDesign] = useState<DesignId>(3);
  const { tg, user } = useTelegram();
  const hasTrackedOpen = useRef(false);
  const hasVerifiedTelegramAuth = useRef(false);
  const hasIdentifiedUser = useRef(false);

  const nextDesign = getNextDesign(currentDesign);
  const isTelegramMiniApp = Boolean(tg);

  useEffect(() => {
    if (hasTrackedOpen.current) {
      return;
    }

    hasTrackedOpen.current = true;
    captureEvent("miniapp_open", {
      is_telegram_mini_app: isTelegramMiniApp,
      telegram_version: tg?.version,
      telegram_color_scheme: tg?.colorScheme,
      telegram_start_param: tg?.initDataUnsafe?.start_param,
    });

    registerSuperProperties({
      is_telegram_mini_app: isTelegramMiniApp,
      telegram_version: tg?.version,
      telegram_color_scheme: tg?.colorScheme,
      telegram_start_param: tg?.initDataUnsafe?.start_param,
    });
  }, [isTelegramMiniApp, tg]);

  useEffect(() => {
    if (!user || hasIdentifiedUser.current) {
      return;
    }

    hasIdentifiedUser.current = true;
    identifyUser(`telegram_${user.id}`, {
      telegram_user_id: user.id,
      telegram_first_name: user.first_name,
      telegram_last_name: user.last_name,
      telegram_username: user.username,
    });
  }, [user]);

  useEffect(() => {
    if (!tg?.initData || hasVerifiedTelegramAuth.current) {
      return;
    }

    hasVerifiedTelegramAuth.current = true;

    const verifyTelegramInitData = async () => {
      try {
        const response = await fetch("/api/telegram/verify", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            initData: tg.initData,
          }),
        });

        const data = (await response.json()) as TelegramVerifyResponse;

        if (!response.ok || !data.valid) {
          captureEvent("telegram_auth_failed", {
            status_code: response.status,
            reason: data.message || "telegram verification failed",
          });
          return;
        }

        if (data.user) {
          identifyUser(`telegram_${data.user.id}`, {
            telegram_user_id: String(data.user.id),
            telegram_first_name: data.user.first_name,
            telegram_last_name: data.user.last_name,
            telegram_username: data.user.username,
            telegram_language_code: data.user.language_code,
          });
        }

        captureEvent("telegram_auth_verified", {
          auth_date: data.authDate,
          query_id: data.queryId,
          start_param: data.startParam,
          verified_user_id: data.user?.id,
        });
      } catch (error) {
        captureEvent("telegram_auth_failed", {
          reason: error instanceof Error ? error.message : "unknown verification error",
        });
      }
    };

    void verifyTelegramInitData();
  }, [tg]);

  useEffect(() => {
    captureEvent("design_viewed", { design_id: currentDesign });
  }, [currentDesign]);

  useEffect(() => {
    const onPageHide = () => {
      captureEvent("session_end", {
        is_telegram_mini_app: isTelegramMiniApp,
      });
    };

    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("pagehide", onPageHide);
    };
  }, [isTelegramMiniApp]);

  const handleSwitchDesign = () => {
    captureEvent("deck_design_switched", {
      from_design: currentDesign,
      to_design: nextDesign,
    });
    setCurrentDesign(nextDesign);
  };

  return (
    <div className="h-[100dvh] overflow-hidden">
      {currentDesign === 3 && (
        <Design3 onSwitchDesign={handleSwitchDesign} nextDesign={nextDesign} />
      )}
      {currentDesign === 4 && (
        <Design4 onSwitchDesign={handleSwitchDesign} nextDesign={nextDesign} />
      )}
      {currentDesign === 5 && (
        <Design5 onSwitchDesign={handleSwitchDesign} nextDesign={nextDesign} />
      )}
    </div>
  );
}
