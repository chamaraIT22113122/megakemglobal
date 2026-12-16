import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  X,
  Trash2,
  MessageCircle,
  FileText,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from 'lucide-react';
import { useSpecCart } from '../context/SpecCartContext';

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function SpecDrawer() {
  const { items, drawerOpen, setDrawerOpen, removeItem, clearItems } = useSpecCart();
  const [showMeta, setShowMeta] = useState(false);
  const [projectMeta, setProjectMeta] = useState({
    projectName: '',
    consultant: '',
    location: '',
    preparedBy: '',
  });

  if (items.length === 0 && !drawerOpen) return null;

  const whatsappSpecUrl = `https://wa.me/94777535755?text=${encodeURIComponent(
    `Hello Megakem Technical Desk, please provide a Project BOQ & Technical Quotation${
      projectMeta.projectName ? ` for "${projectMeta.projectName}"` : ''
    }${projectMeta.location ? ` (${projectMeta.location})` : ''}:\n\n${items
      .map(
        (item, idx) =>
          `${idx + 1}. ${item.name} (${item.category} — ${item.packSize})${
            item.quantityNote ? ` | Est: ${item.quantityNote}` : ''
          }`
      )
      .join('\n')}`
  )}`;

  const handleExportTenderPdf = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
    const refId = `MK-BOQ-${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}${String(now.getDate()).padStart(2, '0')}-${String(now.getTime()).slice(-4)}`;

    const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>MEGAKEM Technical Submittal &amp; BOQ — ${escapeHtml(refId)}</title>
    <style>
      @page { size: A4; margin: 16mm; }
      * { box-sizing: border-box; }
      body { font-family: 'Segoe UI', Arial, sans-serif; margin: 0; padding: 28px; color: #0a2239; background: #fff; }
      .header { background: linear-gradient(135deg, #0d446c 0%, #194da0 100%); color: #fff; padding: 26px 28px; border-radius: 14px; position: relative; overflow: hidden; }
      .header-bar { height: 5px; display: flex; margin: 18px -28px -26px; }
      .b1 { flex: 1; background: #0d446c; } .b2 { flex: 1; background: #194da0; } .b3 { flex: 1; background: #05c3f5; } .b4 { flex: 1; background: #bdd630; }
      .kicker { font-size: 10px; font-weight: 800; letter-spacing: 0.22em; text-transform: uppercase; color: #bdd630; margin-bottom: 6px; }
      h1 { margin: 0; font-size: 22px; font-weight: 800; letter-spacing: -0.01em; }
      .sub { margin: 6px 0 0; font-size: 12px; color: rgba(255,255,255,0.82); }
      .ref-row { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; font-size: 11px; color: rgba(255,255,255,0.9); }
      .badges { display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0; }
      .badge { font-size: 10px; font-weight: 700; padding: 5px 10px; border-radius: 999px; background: #f0f6fc; color: #0d446c; border: 1px solid #cfe0f2; }
      .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 16px 0 20px; padding: 14px 16px; background: #f8fafd; border: 1px solid #dce7f2; border-radius: 10px; font-size: 12px; }
      .meta-label { font-size: 9px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.16em; color: #194da0; margin-bottom: 2px; }
      table { width: 100%; border-collapse: collapse; margin-top: 8px; }
      th, td { border: 1px solid #d5e1ee; padding: 10px 12px; text-align: left; font-size: 12px; vertical-align: top; }
      th { background: #0d446c; color: #fff; font-size: 10px; text-transform: uppercase; letter-spacing: 0.12em; }
      tbody tr:nth-child(even) { background: #f9fbfd; }
      .qty-pill { display: inline-block; background: #eef8d6; color: #0d446c; border: 1px solid #bdd630; border-radius: 6px; padding: 3px 8px; font-size: 11px; font-weight: 700; }
      .warranty { margin-top: 22px; padding: 14px 16px; border-left: 4px solid #bdd630; background: #f5f9fd; border-radius: 0 10px 10px 0; font-size: 11.5px; line-height: 1.55; }
      .warranty strong { color: #0d446c; }
      .sign-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 28px; font-size: 11px; color: #475569; }
      .sign-line { border-top: 1px solid #94a3b8; margin-top: 34px; padding-top: 6px; }
      .footer { margin-top: 26px; font-size: 10.5px; color: #475569; border-top: 2px solid #0d446c; padding-top: 10px; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      @media print { body { padding: 0; } .no-print { display: none; } }
    </style>
  </head>
  <body>
    <div class="header">
      <div class="kicker">MEGAKEM TECHNICAL SUBMITTAL &amp; PROJECT BOQ DOSSIER</div>
      <h1>Construction Chemicals &amp; Waterproofing Specification</h1>
      <p class="sub">Megakem Lanka (Pvt) Ltd &amp; Megakem Engineering (Pvt) Ltd • Member of Wardena Venture Holdings</p>
      <div class="ref-row">
        <span><strong>Document Ref:</strong> ${escapeHtml(refId)}</span>
        <span><strong>Date:</strong> ${escapeHtml(dateStr)}</span>
        <span><strong>Total Systems:</strong> ${items.length}</span>
      </div>
      <div class="header-bar"><span class="b1"></span><span class="b2"></span><span class="b3"></span><span class="b4"></span></div>
    </div>

    <div class="badges">
      <span class="badge">✓ ISO 9001:2015 Certified Manufacturing</span>
      <span class="badge">✓ ECO Label Certified Formulations</span>
      <span class="badge">✓ 10-Year Engineering Warranty Eligible</span>
      <span class="badge">✓ Sri Lanka &amp; Maldives Technical Support</span>
    </div>

    <div class="meta-grid">
      <div><div class="meta-label">Project Name</div><div>${escapeHtml(projectMeta.projectName || 'To Be Confirmed')}</div></div>
      <div><div class="meta-label">Client / Consultant / QS</div><div>${escapeHtml(projectMeta.consultant || 'To Be Confirmed')}</div></div>
      <div><div class="meta-label">Site Location</div><div>${escapeHtml(projectMeta.location || 'Sri Lanka / Maldives')}</div></div>
      <div><div class="meta-label">Prepared By</div><div>${escapeHtml(projectMeta.preparedBy || 'Megakem Digital Spec Tool')}</div></div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width: 34px;">#</th>
          <th>Product Name</th>
          <th>System Category</th>
          <th>Standard Packaging</th>
          <th>Estimated Quantity / Scope</th>
        </tr>
      </thead>
      <tbody>
        ${items
          .map(
            (i, idx) => `<tr>
              <td><strong>${idx + 1}</strong></td>
              <td><strong>${escapeHtml(i.name)}</strong></td>
              <td>${escapeHtml(i.category || 'Megakem System')}</td>
              <td>${escapeHtml(i.packSize || 'Standard Pack')}</td>
              <td>${
                i.quantityNote
                  ? `<span class="qty-pill">${escapeHtml(i.quantityNote)}</span>`
                  : 'As per site BOQ &amp; TDS coverage'
              }</td>
            </tr>`
          )
          .join('')}
      </tbody>
    </table>

    <div class="warranty">
      <strong>Engineering Compliance &amp; 10-Year Warranty Note:</strong> All listed Megakem systems are manufactured under ISO 9001:2015 quality controls. Turnkey application executed and inspected by <strong>Megakem Engineering (Pvt) Ltd</strong> qualifies for Megakem's 10-Year Engineering Warranty subject to substrate inspection and adherence to Technical Data Sheets (TDS).
    </div>

    <div class="sign-grid">
      <div><div class="sign-line"><strong>Prepared / Submitted By</strong> (Consultant / QS / Contractor)</div></div>
      <div><div class="sign-line"><strong>Megakem Technical Desk Verification</strong> (Megakem Engineering Pvt Ltd)</div></div>
    </div>

    <div class="footer">
      <div><strong>Head Office:</strong> No. 600, Welikada-Nawala Road, Sri Jayawardenepura Kotte, Sri Lanka</div>
      <div><strong>Hotline:</strong> +94 74 310 2653 / +94 777 535 755 • <strong>info@megakemglobal.com</strong></div>
    </div>
  </body>
</html>`;

    const win = window.open('', '_blank', 'width=960,height=780');
    if (win) {
      win.document.write(html);
      win.document.close();
      win.focus();
      setTimeout(() => win.print(), 250);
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
          <span className="text-xs font-extrabold tracking-wide">Project BOQ</span>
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
              data-lenis-prevent
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
            >
              <div className="bg-gradient-to-r from-[#0d446c] to-[#194da0] text-white p-5 sm:p-6 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#bdd630]">
                    Architect &amp; QS Tender Submittal
                  </div>
                  <h2 className="text-lg font-extrabold mt-0.5">
                    Project BOQ Dossier ({items.length})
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

              {/* Expandable Project Tender Details */}
              <div className="border-b border-slate-200 bg-[#f8fafd] px-5 py-3">
                <button
                  type="button"
                  onClick={() => setShowMeta((v) => !v)}
                  className="w-full flex items-center justify-between text-xs font-extrabold text-[#0d446c] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#05c3f5]" />
                    Add Project / Consultant Details for PDF Cover
                  </span>
                  {showMeta ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
                {showMeta && (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      placeholder="Project Name (e.g. Colombo Tower)"
                      value={projectMeta.projectName}
                      onChange={(e) =>
                        setProjectMeta((m) => ({ ...m, projectName: e.target.value }))
                      }
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#05c3f5] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Consultant / QS / Client"
                      value={projectMeta.consultant}
                      onChange={(e) =>
                        setProjectMeta((m) => ({ ...m, consultant: e.target.value }))
                      }
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#05c3f5] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Site Location / District"
                      value={projectMeta.location}
                      onChange={(e) =>
                        setProjectMeta((m) => ({ ...m, location: e.target.value }))
                      }
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#05c3f5] focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Prepared By (Your Name)"
                      value={projectMeta.preparedBy}
                      onChange={(e) =>
                        setProjectMeta((m) => ({ ...m, preparedBy: e.target.value }))
                      }
                      className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#05c3f5] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-3">
                {items.length === 0 ? (
                  <div className="py-12 text-center text-xs text-slate-500 space-y-3">
                    <p>
                      Your project BOQ list is empty. Add products from the catalog or build a
                      multi-surface pack estimate.
                    </p>
                    <Link
                      to="/estimator"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0d446c] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#194da0]"
                    >
                      <Calculator className="w-3.5 h-3.5 text-[#bdd630]" />
                      Open Pack-Size Estimator
                    </Link>
                  </div>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200 bg-[#f8fafd] p-3.5 flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-xl bg-white object-contain p-1.5 border border-slate-200 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#0096d7] truncate">
                          {item.category}
                        </div>
                        <Link
                          to={`/product/${item.id}`}
                          onClick={() => setDrawerOpen(false)}
                          className="text-xs font-extrabold text-[#0d446c] hover:text-[#194da0] line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <div className="text-[11px] text-slate-500 mt-0.5">{item.packSize}</div>
                        {item.quantityNote && (
                          <div className="mt-1 inline-block rounded-md bg-[#eef8d6] border border-[#bdd630]/70 px-2 py-0.5 text-[10px] font-extrabold text-[#0d446c]">
                            {item.quantityNote}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="border-t border-slate-200 p-5 space-y-2.5 bg-[#f8fafd]">
                  <button
                    type="button"
                    onClick={handleExportTenderPdf}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0d446c] hover:bg-[#194da0] text-white py-3 px-4 text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#bdd630]" />
                    Export Branded BOQ / Tender PDF
                  </button>
                  <a
                    href={whatsappSpecUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1fb857] text-white py-2.5 px-4 text-xs font-extrabold uppercase tracking-wider shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send BOQ via WhatsApp
                  </a>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/estimator"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 hover:border-[#05c3f5] text-[#0d446c] py-2 px-3 text-[11px] font-extrabold transition-colors"
                    >
                      <Calculator className="w-3.5 h-3.5 text-[#05c3f5]" />
                      Pack Estimator
                    </Link>
                    <Link
                      to="/contact-us"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#bdd630] hover:bg-[#cbe33c] text-[#041220] py-2 px-3 text-[11px] font-extrabold transition-colors"
                    >
                      Book Site Visit
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={clearItems}
                    className="w-full text-center text-[11px] font-bold text-slate-400 hover:text-red-500 pt-1 cursor-pointer"
                  >
                    Clear All Items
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
