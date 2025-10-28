class Processor {
  static Process(data) {
    var splitArray = data.split("\r\n");
    var rows = [];

    splitArray.forEach((row) => {
      var arr = row.split(",");
      rows.push(arr);
    });

    return rows;
  }
}

module.exports = Processor;
