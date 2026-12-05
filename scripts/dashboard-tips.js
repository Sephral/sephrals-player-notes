// The "Did you know?" tips of the dashboard (library tips.mjs). Pure data: the keys are the usage features of the module.

/**
 * @param {{sheetButtons: () => boolean}} env   What decides whether a tip applies
 * @returns {object[]}
 */
export function dashboardTips({ sheetButtons }) {
  return [
    { key: "noteFromChat", text: "SPN.Tips.chat", player: false },
    { key: "quickNote", text: "SPN.Tips.quick", player: false },
    { key: "notesExport", text: "SPN.Tips.export", player: false, highlight: "[data-action='export-notes']" },
    { key: "notesImport", text: "SPN.Tips.import", player: false, highlight: "[data-action='import-json']" },
    { key: "noteCreate", text: "SPN.Tips.sheet", player: false, available: () => sheetButtons() }
  ];
}
