var SHEET_ID = '1xQ91kPIdrQLhO9l1yNIOc4zPJgV4WAwK2Sw-khoNh5E';

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName('Sheet1');
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      new Date().toISOString(),
      data.affiliation || '',
      data.role || '',
      (data.topics || []).join(', '),
      data.suggestedTopics || '',
      data.format || '',
      data.preferredTime || '',
      data.experience || '',
      data.comments || ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({success:true})).setMimeType(ContentService.MimeType.JSON);
  } catch(err) {
    return ContentService.createTextOutput(JSON.stringify({success:false,error:err.toString()})).setMimeType(ContentService.MimeType.JSON);
  }
}
function doGet(e) {
  return ContentService.createTextOutput(JSON.stringify({status:'ok'})).setMimeType(ContentService.MimeType.JSON);
}