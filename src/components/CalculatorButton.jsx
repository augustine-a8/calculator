function CalculatorButton({ title, onClick }) {
  return (
    <button
      className="rounded-full w-12 h-12 border border-gray-500 bg-gray-500"
      onClick={onClick}
    >
      <p className="text-white text-[24px] font-semibold">{title}</p>
    </button>
  );
}
export default CalculatorButton;
