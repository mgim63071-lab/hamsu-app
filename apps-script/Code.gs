/**
 * 기말과제 · 객관식 결과 저장용 Google Apps Script
 *
 * 쓰는 법: 구글 시트 → 확장 프로그램 → Apps Script → 이 코드 전체 붙여넣기 → 저장
 *          → 배포 → 새 배포 → 유형: 웹 앱 → 실행: 나 / 액세스: 모든 사용자 → 배포 → 웹 앱 URL 복사
 *          (코드를 고친 뒤에는 배포 관리 → 연필 → 새 버전 → 배포)
 */
var SHEET_NAME = '결과';
var HEADERS = ['제출일시', '학번', '이름', '학과', '1번 점수', '2번 점수', '3번 점수', '4번 점수', '5번 점수', '총점', '제출 답안(번호)', '칭찬 코멘트 1', '칭찬 코멘트 2'];

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#e8eefc');
  }
  // 글자로 저장할 칸: 날짜/학번(앞자리 0 보존)/이름/학과/답안/코멘트. '=' 로 시작해도 수식으로 실행되지 않음
  ['A:D', 'K:M'].forEach(function (r) { sh.getRange(r).setNumberFormat('@'); });
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    var sh = getSheet_();

    var last = sh.getLastRow();
    if (last > 1) {
      var ids = sh.getRange(2, 2, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]) === String(d.studentId)) return json_({ result: 'duplicate' });
      }
    }

    var when = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
    sh.appendRow([
      when, String(d.studentId), String(d.name), String(d.dept),
      d.scores[0], d.scores[1], d.scores[2], d.scores[3], d.scores[4],
      d.total, String(d.picked), String(d.comment1), String(d.comment2)
    ]);
    return json_({ result: 'ok' });
  } catch (err) {
    return json_({ result: 'error', message: String(err) });
  } finally {
    lock.releaseLock();
  }
}

// 주소를 브라우저로 열어 봤을 때 살아 있는지만 알려 줍니다 (시트 내용은 보여 주지 않음)
function doGet() {
  return json_({ result: 'alive' });
}
