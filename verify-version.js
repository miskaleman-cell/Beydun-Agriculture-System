#!/usr/bin/env node
/**
 * verify-version.js
 * يتأكد أن رقم "BAYDOUN AGRO V<رقم>" في أعلى CHANGELOG.md يطابق
 * APP_VERSION في index.html. شغّله قبل كل تسليم:
 *
 *   node verify-version.js
 *
 * exit code 0 = متطابق، 1 = غير متطابق أو ملف مفقود.
 */
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const CHANGELOG_PATH = path.join(DIR, 'CHANGELOG.md');
const INDEX_PATH = path.join(DIR, '..', 'deploy', 'index.html');

function fail(msg) {
  console.error('❌ ' + msg);
  process.exit(1);
}

if (!fs.existsSync(CHANGELOG_PATH)) fail('CHANGELOG.md غير موجود في ' + DIR);
if (!fs.existsSync(INDEX_PATH)) fail('deploy/index.html غير موجود');

const changelog = fs.readFileSync(CHANGELOG_PATH, 'utf8');
const indexHtml = fs.readFileSync(INDEX_PATH, 'utf8');

// يقبل عناوين سجل التغييرات بصيغتي V20.19 أو BEYDUN AGRO V20.19،
// مع رمز اختياري، ويقرأ أول عنوان فعلي يبدأ بمستوى ##.
const changelogMatch = changelog.match(/^##\s*(?:🏷️\s*)?(?:BAYDOUN AGRO\s+)?V(\d+(?:\.\d+)?)(?:\s|$)/im);
if (!changelogMatch) fail('لم يُعثر على عنوان "BAYDOUN AGRO V<رقم>" في CHANGELOG.md');
const changelogVersion = changelogMatch[1];

// يبحث عن: var APP_VERSION = '<رقم>';
const appVersionMatch = indexHtml.match(/var\s+APP_VERSION\s*=\s*['"](\d+(?:\.\d+)?)['"]/);
if (!appVersionMatch) fail("لم يُعثر على 'var APP_VERSION = ...' في index.html");
const appVersion = appVersionMatch[1];

if (changelogVersion !== appVersion) {
  fail(
    'عدم تطابق الإصدار!\n' +
    '   CHANGELOG.md   → BAYDOUN AGRO V' + changelogVersion + '\n' +
    '   index.html     → APP_VERSION = ' + appVersion + '\n' +
    '   حدّث أحدهما ليطابق الآخر قبل التسليم.'
  );
}

console.log('✅ الإصدار متطابق: BAYDOUN AGRO V' + changelogVersion + ' = APP_VERSION ' + appVersion);
process.exit(0);
