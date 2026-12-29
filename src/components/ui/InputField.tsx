type InputFieldProps = {
  text: string;
  minValue: number;
  maxValue: number;
  placeholder: string;
};

function InputField({ text, minValue, maxValue, placeholder }: InputFieldProps) {
  return (
    <label htmlFor={text.toLowerCase()} className="grid gap-2 text-sm">
      {text} ({minValue} - {maxValue})
      <input
        id={text.toLowerCase()}
        name={text.toLowerCase()}
        className="input"
        placeholder={placeholder}
        type="number"
        min={minValue}
        max={maxValue}
      />
    </label>
  );
}

export default InputField;
