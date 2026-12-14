import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ClipboardList, X, Trash2, MessageCircle, Printer, ArrowUpRight } from 'lucide-react';
import { useSpecCart } from '../context/SpecCartContext';

export default function SpecDrawer() {
  const { items, drawerOpen, setDrawerOpen, removeItem, clearItems } = useSpecCart();

  if (items.length === 0 && !drawerOpen) return null;

  const whatsappSpecUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, please provide a Project BOQ & Technical Quotation for the following Megakem products:\n\n${items
      .map((item, idx) => `${idx + 1}. ${item.name} (${item.category} — ${item.packSize})`)
      .join('\n')}`
  )}`;

  const handlePrintSpec = () => {
    const html = `
      <html>
        <head>
          <title>MEGAKEM Project Specification Sheet</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 36px; color: #0d446c; }
            h1 { margin: 0 0 6px; font-size: 24px; }
            p.sub { color: #555; font-size: 13px; margin: 0 0 24px; }
            table { width: 100%; border-collapse: collapse; margin-top: 12px; }
            th, td { border: 1px solid #d5e1ee; padding: 10px 12px; text-align: left; font-size: 13px; }
            th { background: #0d446c; color: #fff; }
            .footer { margin-top: 28px; font-size: 11px; color: #666; border-top: 2px solid #bdd630; padding-top: 12px; }
          </style>
        </head>
        <body>
          <h1>MEGAKEM — Project Specification &amp; BOQ List</h1>
          <p class="sub">Megakem Lanka (Pvt) Ltd &amp; Megakem Engineering (Pvt) Ltd • ISO 9001:2015 &amp; ECO Label Certified</p>
          <table>
            <thead><tr><th>#</th><th>Product Name</th><th>System Category</th><th>Standard Packaging</th></tr></thead>
            <tbody>
              ${items
                .map(
                  (i, idx) =>
                    `<tr><td>${idx + 1}</td><td><strong>${i.name}</strong></td><td>${i.category}</td><td>${i.packSize}</td></tr>`
                )
                .join('')}
            </tbody>
          </table>
          <div class="footer">
            Technical Hotline: +94 74 310 2653 / +94 777 535 755 • Email: info@megakemglobal.com • www.megakemglobal.com
          </div>
        </body>
      </html>`;
    const win = window.open('', '_blank', 'width=900,height=700');
    if (win) {
      win.document.write(html);
      win.document.close();
      win.focus();
      win.print();
    }
  };

  return (
    <>
      {/* Floating Bottom-Left Spec List Pill (Appears when 1+ products are added) */}
      {items.length > 0 && !drawerOpen && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => setDrawerOpen(true)}
          className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#0d446c] text-white px-4 py-2.5 shadow-[0_14px_36px_-10px_rgba(13,68,108,0.65)] border border-[#bdd630]/60 hover:bg-[#194da0] transition-all cursor-pointer"
        >
          <ClipboardList className="w-4 h-4 text-[#bdd630]" />
          <span className="text-xs font-extrabold tracking-wide">Project Spec</span>
          <span className="w-6 h-6 rounded-full bg-[#bdd630] text-[#0d446c] text-xs font-extrabold flex items-center justify-center">
            {items.length}
          </span>
        </motion.button>
      )}

      {/* Slide-Over Project Spec / BOQ Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#0d446c]/55 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
            >
              <div className="bg-[#0d446c] text-white p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                    Architect &amp; QS Tool
                  </div>
                  <h2 className="text-lg font-extrabold mt-0.5">
                    Project Spec List ({items.length})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close Spec List"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-3">
                {items.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-500">
                    Your project spec list is empty. Add products from the catalog to generate a branded BOQ spec sheet.
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl bg-[#f3f7fb] border border-slate-200/80 p-3.5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-xl object-contain bg-white border border-slate-200 p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={() => setDrawerOpen(false)}
                            className="text-sm font-extrabold text-[#0d446c] hover:text-[#194da0] truncate block"
                          >
                            {item.name}
                          </Link>
                          <div className="text-[11px] text-slate-500 truncate">{item.category}</div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg cursor-pointer shrink-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="p-5 border-t border-slate-200 bg-[#f8fafd] space-y-2.5">
                  <a
                    href={whatsappSpecUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 text-xs font-extrabold text-white hover:bg-[#1fb858] transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Full Spec List to WhatsApp
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handlePrintSpec}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0d446c] py-2.5 text-xs font-extrabold text-white hover:bg-[#194da0] cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5 text-[#bdd630]" />
                      Print / Save PDF
                    </button>
                    <Link
                      to="/contact-us"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-[#0d446c]/25 py-2.5 text-xs font-extrabold text-[#0d446c] hover:bg-white"
                    >
                      Request Quote <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={clearItems}
                    className="w-full text-[11px] font-bold text-slate-400 hover:text-red-600 pt-1 cursor-pointer"
                  >
                    Clear Spec List
                  </button>
                </div>
              )}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
