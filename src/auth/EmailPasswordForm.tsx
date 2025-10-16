import { useState } from "react";
import {
  canSubmitForm,
  handlePasswordInput,
  maskPassword,
} from "../utils/form";
import { FORM_CONSTANTS } from "../constants/form";
import { type Credentials } from "../types/auth";

export function EmailPasswordForm(props: {
  onSubmit: (values: Credentials) => void;
}) {
  const { onSubmit } = props;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canSubmit = canSubmitForm(email, password);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    onSubmit({ email, password });
  }

  const getButtonClasses = () => {
    const baseClasses =
      "rounded-lg pt-2 pb-2 font-normal text-base leading-6 w-full";

    return canSubmit
      ? `${baseClasses} text-white`
      : `${baseClasses} border border-[#D9D9D9] bg-[#0000000A] text-black/25`;
  };

  const getButtonStyle = () => {
    return canSubmit
      ? {
          background: FORM_CONSTANTS.PRIMARY_COLOR,
          boxShadow: FORM_CONSTANTS.BOX_SHADOW,
        }
      : undefined;
  };

  return (
    <>
      <div className="w-full flex items-center justify-center p-5">
        <img src="src/assets/logo.svg" alt="logo" />
      </div>
      <h3 className="font-semibold text-2xl text-center text-black/88 mt-1">
        {FORM_CONSTANTS.TITLE}
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-6">
        <div className={FORM_CONSTANTS.INPUT_CLASSES}>
          <img src="src/assets/user.svg" alt="user" />
          <input
            className={FORM_CONSTANTS.INPUT_FIELD_CLASSES}
            id="email"
            type="email"
            placeholder={FORM_CONSTANTS.EMAIL_PLACEHOLDER}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className={FORM_CONSTANTS.INPUT_CLASSES}>
          <img src="src/assets/lock.svg" alt="lock" />
          <input
            className={FORM_CONSTANTS.INPUT_FIELD_CLASSES}
            id="password"
            type="text"
            placeholder={FORM_CONSTANTS.PASSWORD_PLACEHOLDER}
            value={maskPassword(password)}
            onChange={(e) => handlePasswordInput(e, password, setPassword)}
            autoComplete="off"
            inputMode="text"
          />
        </div>
        <button
          type="submit"
          disabled={!canSubmit}
          className={getButtonClasses()}
          style={getButtonStyle()}
        >
          {FORM_CONSTANTS.SUBMIT_BUTTON_TEXT}
        </button>
      </form>
    </>
  );
}
