export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'success' | 'error';

type ButtonProps = {
  text: string;
  variant: ButtonVariant;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
};

function Button({ text, variant, type = 'button', disabled, onClick }: ButtonProps) {
  return (
    <button
      type={type}
      className={`button button-${variant}`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}

export default Button;
