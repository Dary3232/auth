import { useState, useEffect } from 'react';

export const emailRegex = /[^@\s]+@[^@\s]+\.[^@\s]+/;

export const validateEmail = (email: string): boolean => {
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length > 0;
};

export const canSubmitForm = (email: string, password: string): boolean => {
  return validateEmail(email) && validatePassword(password);
};

export const maskPassword = (password: string): string => {
  return "*".repeat(password.length);
};

export const generateAuthCode = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export interface PasswordInputEvent {
  inputType?: string;
  data?: string | null;
}

export const handlePasswordInput = (
  event: React.ChangeEvent<HTMLInputElement>,
  currentPassword: string,
  setPassword: (password: string) => void
): void => {
  const target = event.target;
  const maskedValue = target.value;
  const prevLen = currentPassword.length;
  const nextLen = maskedValue.length;

  const nativeEvent = event.nativeEvent as InputEvent;
  const inputType = nativeEvent.inputType;
  const data = nativeEvent.data;

  if (inputType === "insertText" && typeof data === "string" && data.length > 0) {
    setPassword(currentPassword + data);
    return;
  }

  if (inputType === "deleteContentBackward") {
    setPassword(currentPassword.slice(0, -1));
    return;
  }

  if (nextLen > prevLen) {
    const diff = nextLen - prevLen;
    setPassword(currentPassword + "".padEnd(diff, ""));
    return;
  }

  if (nextLen < prevLen) {
    const diff = prevLen - nextLen;
    setPassword(currentPassword.slice(0, Math.max(0, prevLen - diff)));
    return;
  }
};

export const useTimer = (initialTime: number) => {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setIsExpired(true);
    }
  }, [timeLeft]);

  const resetTimer = (newTime: number) => {
    setTimeLeft(newTime);
    setIsExpired(false);
  };

  return { timeLeft, isExpired, resetTimer };
};
