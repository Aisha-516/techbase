function omikujishow() {
  var omikuji = new Array("大吉", "中吉", "小吉");

  var number1 = Math.random();
  var number2 = number1 * 3;
  var number = Math.floor(number2);
  var message = omikuji[number];

  var object = document.getElementById("omikuji");
  object.innerText = message;

  // 結果ごとに文字色を変える
  if (message == "大吉") {
    object.style.color = "red";
  } else if (message == "中吉") {
    object.style.color = "orange";
  } else {
    object.style.color = "blue";
  }

  // ボタンの文字を変更
  var button = document.getElementById("button");
  button.innerText = "もう一度おみくじを引く";

  // 運勢の詳細を表示
  var detail = document.getElementById("detail");

  if (message == "大吉") {
    detail.innerHTML = `
      <ul>
        <li>勉強運：とても良い</li>
        <li>恋愛運：最高</li>
        <li>金運：良い</li>
      </ul>
    `;
  } else if (message == "中吉") {
    detail.innerHTML = `
      <ul>
        <li>勉強運：良い</li>
        <li>恋愛運：普通</li>
        <li>金運：少し良い</li>
      </ul>
    `;
  } else {
    detail.innerHTML = `
      <ul>
        <li>勉強運：努力が必要</li>
        <li>恋愛運：焦らずに</li>
        <li>金運：節約すると良い</li>
      </ul>
    `;
  }
}
