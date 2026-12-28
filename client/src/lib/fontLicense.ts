// Where to read the full text of a licence named on a font page.
export function licenseTextUrl(license: string): string | undefined {
  if (/Open Font/i.test(license)) return "/fonts/licenses/OFL-1.1.txt";
  if (/Apache/i.test(license)) return "https://www.apache.org/licenses/LICENSE-2.0";
  if (/Affero/i.test(license)) return "https://www.gnu.org/licenses/agpl-3.0.html";
  if (/LGPL|Lesser/i.test(license)) return "https://www.gnu.org/licenses/lgpl-3.0.html";
  if (/General Public License v2/i.test(license)) return "/fonts/licenses/KACST-GPL-2.0.txt";
  if (/General Public/i.test(license)) return "https://www.gnu.org/licenses/gpl-3.0.html";
  if (/Unlicense/i.test(license)) return "https://unlicense.org/";
  if (/مجمع الملك فهد/.test(license)) return "/fonts/licenses/KFGQPC-Uthman-Taha-Naskh-License.txt";
  return undefined;
}
