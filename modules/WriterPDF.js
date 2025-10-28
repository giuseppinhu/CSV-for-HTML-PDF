const pdf = require("html-pdf");

class WriterPDF {
  static Write(filename, html) {
    pdf.create(html, {}).toFile(filename, (erro) => {});
  }
}

module.exports = WriterPDF;
