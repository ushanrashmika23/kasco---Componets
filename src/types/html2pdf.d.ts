declare module 'html2pdf.js' {
  interface Html2PdfOptions {
    margin?: number | number[];
    filename?: string;
    image?: { type?: string; quality?: number };
    html2canvas?: { scale?: number; useCORS?: boolean };
    jsPDF?: { unit?: string; format?: string; orientation?: string };
  }

  function html2pdf(): any;
  function html2pdf(element: HTMLElement, options?: Html2PdfOptions): any;

  export = html2pdf;
}
