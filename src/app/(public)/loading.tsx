export default function PublicLoading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-gray-50 px-6">
      <div className="text-center">
        <div className="mx-auto mb-5 h-12 w-12 rounded-full border-4 border-[#e18132]/20 border-t-[#e18132] animate-spin" />
        <p className="font-ui text-sm font-semibold uppercase tracking-[0.2em] text-[#05065b]/60">
          Loading PRACTICE
        </p>
      </div>
    </div>
  );
}
