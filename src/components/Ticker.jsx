const items = ['HP', 'Epson', 'Canon', 'Brother', 'Ricoh', 'Samsung', 'Xerox', 'Kyocera', 'Lexmark', 'Dell', 'Lenovo', 'Asus'];

export default function Ticker() {
  const doubled = [...items, ...items];
  return (
    <div className="border-t border-b border-slate-200 bg-slate-50 py-4 overflow-hidden">
      <div className="flex w-max animate-[ticker_20s_linear_infinite]">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-8 font-display font-bold text-sm tracking-widest text-slate-400 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-blue/40" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
