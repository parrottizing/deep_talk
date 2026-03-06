import { useEffect, useState } from "react";
import { TelegramUser } from "@/lib/types";

export function useTelegram() {
  const [user, setUser] = useState<TelegramUser | null>(null);
  const [ready, setReady] = useState(false);
  
  const tg = window.Telegram?.WebApp;

  useEffect(() => {
    if (!tg) return;
    
    // Set the app as ready
    tg.ready();
    setReady(true);
    
    // Expand the web app to take the full height
    tg.expand();
    
    // Get user data if available
    if (tg.initDataUnsafe?.user) {
      setUser({
        id: tg.initDataUnsafe.user.id.toString(),
        first_name: tg.initDataUnsafe.user.first_name,
        last_name: tg.initDataUnsafe.user.last_name,
        username: tg.initDataUnsafe.user.username,
        photo_url: tg.initDataUnsafe.user.photo_url
      });
    }
  }, [tg]);

  // Function to share a message to chat
  const shareToChat = (text: string) => {
    if (!tg) return;
    
    tg.switchInlineQuery(text);
  };
  
  // Function to show the main button
  const showMainButton = (text: string, onClick: () => void) => {
    if (!tg) return;
    
    tg.MainButton.setText(text);
    tg.MainButton.onClick(onClick);
    tg.MainButton.show();
  };
  
  // Function to hide the main button
  const hideMainButton = () => {
    if (!tg) return;
    
    tg.MainButton.hide();
  };
  
  // Function to show an alert
  const showAlert = (message: string) => {
    if (!tg) return;
    
    tg.showAlert(message);
  };
  
  // Function to close the web app
  const close = () => {
    if (!tg) return;
    
    tg.close();
  };
  
  // Function to trigger haptic feedback
  const hapticFeedback = (
    style: "light" | "medium" | "heavy" | "success" | "error" | "warning",
  ) => {
    if (!tg || !tg.HapticFeedback) return;
    
    if (style === "light" || style === "medium" || style === "heavy") {
      tg.HapticFeedback.impactOccurred(style);
    } else {
      tg.HapticFeedback.notificationOccurred(style);
    }
  };

  return {
    tg,
    user,
    ready,
    shareToChat,
    showMainButton,
    hideMainButton,
    showAlert,
    close,
    hapticFeedback
  };
}
