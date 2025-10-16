export const FORM_CONSTANTS = {
  INPUT_CLASSES: "flex border border-black/15 rounded-[6px] w-full gap-1 py-2 px-[11px] focus-within:border-[#1677FF] focus-within:border-t-[#1677FF]",
  INPUT_FIELD_CLASSES: "text-black font-normal text-base leading-6 w-full outline-none placeholder:text-black/25 placeholder:tracking-normal",

  TITLE: "Sign in to your account to continue",
  EMAIL_PLACEHOLDER: "Email",
  PASSWORD_PLACEHOLDER: "Password",
  SUBMIT_BUTTON_TEXT: "Log in",

  PRIMARY_COLOR: "var(--Components-Button-Global-colorPrimary, #1677FF)",
  BOX_SHADOW: "0px 2px 0px 0px #0591FF1A",

  CODE_TITLE: "Two-Factor Authentication",
  CODE_SUBTITLE: "Enter the 6-digit code from the Google Authenticator app",
  CODE_ERROR_MESSAGE: "Invalid code",
  CODE_EXPIRES_TEXT: "Code expires in",
  CODE_GET_NEW_BUTTON: "Get New",
  CODE_CONTINUE_BUTTON: "Continue",
  CODE_INPUT_CLASSES: "border rounded-md py-3 max-w-[52px] font-semibold text-2xl text-center text-black/88 mt-1 outline-none",
  CODE_ERROR_BORDER: "border-[#FF4D4F]",
  CODE_DEFAULT_BORDER: "border-[#D9D9D9]",
  CODE_ERROR_TEXT_COLOR: "text-[#FF4D4F]",
  CODE_BUTTON_CLASSES: "rounded-lg pt-2 pb-2 font-normal text-base leading-6 w-full",
  CODE_BUTTON_DISABLED: "border border-[#D9D9D9] bg-[#0000000A] text-black/25",
  CODE_BUTTON_ENABLED: "text-white",
  CODE_TIMER_DURATION: 30,
} as const;
