export type Credentials = {
  email: string;
  password: string;
};

export type EmailPasswordFormProps = {
  onSubmit: (values: Credentials) => void;
};

export type CodeFormProps = {
  onBack: () => void;
  onSuccess: (code: string) => void;
};
