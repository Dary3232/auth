import { useMemo, useState } from "react";
import { useTimer, generateAuthCode } from "../utils/form";
import { FORM_CONSTANTS } from "../constants/form";
import { type CodeFormProps } from "../types/auth";

export function CodeForm(props: CodeFormProps) {
  const { onBack, onSuccess } = props;
  const [code, setCode] = useState("");
  const [touched, setTouched] = useState(false);
  const { timeLeft, isExpired, resetTimer } = useTimer(FORM_CONSTANTS.CODE_TIMER_DURATION);

  const isSixDigits = useMemo(() => /^\d{6}$/.test(code), [code]);
  const storedCode = localStorage.getItem('authCode');
  const isValid = code === storedCode;
  const hasError = touched && code.length === 6 && !isValid;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isSixDigits || hasError) return;
    onSuccess(code);
  }

  function generateNewCode() {
    const newCode = generateAuthCode();
    localStorage.setItem('authCode', newCode);
    resetTimer(FORM_CONSTANTS.CODE_TIMER_DURATION);
    setCode("");
    setTouched(false);
    alert(`Новый код: ${newCode}`);
  }

  return (
    <>
      <div className="relative w-full flex items-center justify-center p-5">
        <img
          src="/src/assets/arrow.svg"
          alt="arrow"
          className="absolute top-0 left-0 cursor-pointer"
          onClick={onBack}
        />
        <img src="/src/assets/logo.svg" alt="logo" />
      </div>
      <h3 className="font-semibold text-2xl text-center text-black/88 mt-1">
        {FORM_CONSTANTS.CODE_TITLE}
      </h3>
      <p className="font-normal text-center mt-1 text-black/88 text-base leading-6">
        {FORM_CONSTANTS.CODE_SUBTITLE}
      </p>
      <form onSubmit={handleSubmit}>
        <div className="mt-6">
          <div className="flex gap-2.5 justify-center">
            {Array.from({ length: 6 }, (_, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                pattern="\d*"
                maxLength={1}
                value={code[index] || ""}
                onChange={(e) => {
                  const value = e.target.value.replace(/[^0-9]/g, "");
                  if (value) {
                    const newCode =
                      code.slice(0, index) + value + code.slice(index + 1);
                    setCode(newCode);
                    if (index < 5) {
                      const nextInput = e.target
                        .nextElementSibling as HTMLInputElement;
                      if (nextInput) nextInput.focus();
                    }
                  } else {
                    const newCode =
                      code.slice(0, index) + code.slice(index + 1);
                    setCode(newCode);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !code[index] && index > 0) {
                    const prevInput = (e.target as HTMLInputElement)
                      .previousElementSibling as HTMLInputElement;
                    if (prevInput) prevInput.focus();
                  }
                }}
                onBlur={() => setTouched(true)}
                className={`${FORM_CONSTANTS.CODE_INPUT_CLASSES} ${
                  hasError ? FORM_CONSTANTS.CODE_ERROR_BORDER : FORM_CONSTANTS.CODE_DEFAULT_BORDER
                }`}
              />
            ))}
          </div>
          {hasError && (
            <div className={`mt-[6px] ${FORM_CONSTANTS.CODE_ERROR_TEXT_COLOR} font-normal text-sm leading-[22px]`}>
              {FORM_CONSTANTS.CODE_ERROR_MESSAGE}
            </div>
          )}
          <div className="text-center mt-4">
            {isExpired ? (
              <button
                type="button"
                onClick={generateNewCode}
                className={`${FORM_CONSTANTS.CODE_BUTTON_CLASSES} ${FORM_CONSTANTS.CODE_BUTTON_ENABLED}`}
                style={{
                  background: FORM_CONSTANTS.PRIMARY_COLOR,
                }}
              >
                {FORM_CONSTANTS.CODE_GET_NEW_BUTTON}
              </button>
            ) : (
              <div className="text-black/25">{FORM_CONSTANTS.CODE_EXPIRES_TEXT} {timeLeft}s</div>
            )}
          </div>
          {isSixDigits && (
            <div className="mt-4">
              <button
                type="submit"
                disabled={hasError}
                className={`${FORM_CONSTANTS.CODE_BUTTON_CLASSES} ${
                  hasError ? FORM_CONSTANTS.CODE_BUTTON_DISABLED : FORM_CONSTANTS.CODE_BUTTON_ENABLED
                }`}
                style={
                  !hasError
                    ? {
                        background: FORM_CONSTANTS.PRIMARY_COLOR,
                      }
                    : undefined
                }
              >
                {FORM_CONSTANTS.CODE_CONTINUE_BUTTON}
              </button>
            </div>
          )}
        </div>
      </form>
    </>
  );
}
