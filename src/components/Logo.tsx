export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Infinity Infotech home">
      <span className="flex size-10 items-center justify-center rounded-xl bg-[#123c72] text-white shadow-lg shadow-blue-950/10">
        <span className="text-xl font-bold tracking-tighter">∞</span>
      </span>
      <span className="leading-none">
        <span className="block text-[15px] font-bold tracking-tight text-[#10233e]">INFINITY</span>
        <span className="mt-0.5 block text-[10px] font-semibold tracking-[0.27em] text-[#3979bf]">INFOTECH</span>
      </span>
    </a>
  )
}
