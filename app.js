const Reader = require("./modules/Reader");
const Processor = require("./modules/Processor");
const Table = require("./modules/Table");
const HtmlParser = require("./modules/HtmlParser");
const Writer = require("./modules/Writer");
const WriterPDF = require("./modules/WriterPDF");

const leitor = new Reader();
const escritor = new Writer();

const main = async () => {
  var data = await leitor.Read("./usuarios.csv");
  var dataProcess = Processor.Process(data);

  var users = new Table(dataProcess);

  var html = await HtmlParser.Parser(users);

  escritor.Write(`${Date.now()}.html`, html);

  WriterPDF.Write(`${Date.now()}.pdf`, html);
};

main();
