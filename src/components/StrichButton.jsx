export default function StrichButton({ onClick, disabled, isSelectMode }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full h-20 rounded-2xl text-2xl font-display font-bold transition-all
        ${disabled
          ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
          : isSelectMode
            ? 'bg-danger text-white active:scale-[0.97]'
            : 'bg-primary hover:bg-primary-light active:scale-[0.97] text-white shadow-lg shadow-primary/30'
        }`}
    >
      {isSelectMode ? 'Abbrechen' : 'Strich verteilen!'}
    </button>
  )
}
