"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="cursor-pointer rounded-sm bg-cover px-4 py-2 font-semibold text-white"
    >
      인쇄 · PDF 저장
    </button>
  );
}
